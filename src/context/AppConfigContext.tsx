import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isAdminUser,
  OperationType,
} from '../lib/firebase';
import {
  CURRENT_APP_ID,
  DEFAULT_MORE_APPS,
  DEFAULT_MORE_APPS_CONFIG,
  MoreAppEntry,
  MoreAppsConfig,
} from '../data/moreAppsDefaults';
import { isRunningInAndroidApp, isValidPlayStoreUrl } from '../utils/platform';

const CONFIG_DOC_PATH = 'app_config/more_apps';

function sanitizeAppEntry(entry: MoreAppEntry): MoreAppEntry {
  const safeId = entry.id.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  const safePlayUrl = (entry.playStoreUrl || '').trim().slice(0, 300);
  const safeWebUrl = (entry.webUrl || '').trim().slice(0, 300);

  return {
    id: safeId,
    name: (entry.name || '').trim().slice(0, 120),
    description: (entry.description || '').trim().slice(0, 500),
    category: (entry.category || '').trim().slice(0, 60),
    badge: (entry.badge || '').trim().slice(0, 60),
    webUrl: /^https:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(safeWebUrl)
      ? safeWebUrl
      : 'https://crazycamper.org',
    playStoreUrl: isValidPlayStoreUrl(safePlayUrl) ? safePlayUrl : '',
    enabledOnPlay: Boolean(entry.enabledOnPlay),
  };
}

function mergeAppsWithDefaults(remoteApps: unknown): MoreAppEntry[] {
  if (!Array.isArray(remoteApps)) {
    return DEFAULT_MORE_APPS.map((a) => ({ ...a }));
  }

  const remoteById = new Map<string, Partial<MoreAppEntry>>();
  for (const item of remoteApps) {
    if (item && typeof item === 'object' && typeof (item as MoreAppEntry).id === 'string') {
      const entry = item as MoreAppEntry;
      remoteById.set(entry.id, entry);
    }
  }

  // Start with all default apps so newly added apps always appear in admin
  const merged: MoreAppEntry[] = DEFAULT_MORE_APPS.map((def) => {
    const remote = remoteById.get(def.id);
    if (!remote) return { ...def };
    remoteById.delete(def.id);
    return {
      id: def.id,
      name: typeof remote.name === 'string' && remote.name.trim() ? remote.name : def.name,
      description:
        typeof remote.description === 'string' && remote.description.trim()
          ? remote.description
          : def.description,
      category:
        typeof remote.category === 'string' && remote.category.trim()
          ? remote.category
          : def.category,
      badge: typeof remote.badge === 'string' && remote.badge.trim() ? remote.badge : def.badge,
      webUrl:
        typeof remote.webUrl === 'string' && remote.webUrl.trim() ? remote.webUrl : def.webUrl,
      playStoreUrl: typeof remote.playStoreUrl === 'string' ? remote.playStoreUrl : '',
      enabledOnPlay: remote.enabledOnPlay === true,
    };
  });

  // Preserve any extra entries saved by admin (bounded to 50 total)
  for (const extra of remoteById.values()) {
    if (merged.length >= 50) break;
    if (extra.id && extra.name && extra.webUrl) {
      merged.push(
        sanitizeAppEntry({
          id: extra.id,
          name: extra.name,
          description: extra.description || '',
          category: extra.category || 'App',
          badge: extra.badge || '100 % Gratis',
          webUrl: extra.webUrl,
          playStoreUrl: extra.playStoreUrl || '',
          enabledOnPlay: extra.enabledOnPlay === true,
        })
      );
    }
  }

  return merged;
}

interface AppConfigContextValue {
  config: MoreAppsConfig;
  configLoaded: boolean;
  isAndroidApp: boolean;
  visibleAndroidApps: MoreAppEntry[];
  hasVisibleMoreApps: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  saveConfig: (next: MoreAppsConfig) => Promise<void>;
}

const AppConfigContext = createContext<AppConfigContextValue | undefined>(undefined);

export const AppConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAndroidApp = useMemo(() => isRunningInAndroidApp(), []);
  const [config, setConfig] = useState<MoreAppsConfig>(DEFAULT_MORE_APPS_CONFIG);
  const [configLoaded, setConfigLoaded] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    let active = true;
    async function loadConfig() {
      try {
        const snap = await getDoc(doc(db, 'app_config', 'more_apps'));
        if (!active) return;
        if (snap.exists()) {
          const data = snap.data() as Partial<MoreAppsConfig>;
          setConfig({
            apps: mergeAppsWithDefaults(data.apps),
            buy_coffee: data.buy_coffee === true,
          });
        }
      } catch (error) {
        // Keep safe defaults (buy_coffee: false, enabledOnPlay: false) if offline or rules not yet deployed
        console.warn('Could not load app_config/more_apps, using safe defaults.', error);
      } finally {
        if (active) setConfigLoaded(true);
      }
    }
    void loadConfig();
    return () => {
      active = false;
    };
  }, []);

  const isAdmin = useMemo(() => isAdminUser(user), [user]);

  const visibleAndroidApps = useMemo(() => {
    return config.apps.filter(
      (app) =>
        app.id !== CURRENT_APP_ID &&
        app.enabledOnPlay === true &&
        isValidPlayStoreUrl(app.playStoreUrl)
    );
  }, [config.apps]);

  const hasVisibleMoreApps = isAndroidApp ? visibleAndroidApps.length > 0 : true;

  const signInAdmin = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  const saveConfig = async (next: MoreAppsConfig) => {
    if (!isAdminUser(auth.currentUser)) {
      throw new Error('Endast verifierad administratör (jerker70@gmail.com) kan spara ändringar.');
    }

    const sanitizedApps = next.apps.slice(0, 50).map(sanitizeAppEntry);
    try {
      await setDoc(doc(db, 'app_config', 'more_apps'), {
        apps: sanitizedApps,
        buy_coffee: Boolean(next.buy_coffee),
        updatedAt: serverTimestamp(),
      });
      setConfig({
        apps: sanitizedApps,
        buy_coffee: Boolean(next.buy_coffee),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, CONFIG_DOC_PATH);
    }
  };

  return (
    <AppConfigContext.Provider
      value={{
        config,
        configLoaded,
        isAndroidApp,
        visibleAndroidApps,
        hasVisibleMoreApps,
        user,
        authReady,
        isAdmin,
        signInAdmin,
        signOutAdmin,
        saveConfig,
      }}
    >
      {children}
    </AppConfigContext.Provider>
  );
};

export function useAppConfig(): AppConfigContextValue {
  const ctx = useContext(AppConfigContext);
  if (!ctx) {
    throw new Error('useAppConfig must be used within an AppConfigProvider');
  }
  return ctx;
}

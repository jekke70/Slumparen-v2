import React, { useEffect, useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { isRunningInAndroidApp } from '../utils/platform';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallButton: React.FC = () => {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const inAndroidApp = isRunningInAndroidApp();

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  if (isInstalled || inAndroidApp) return null;

  if (deferredPrompt) {
    return (
      <button
        onClick={install}
        className="flex items-center gap-2 rounded-xl bg-amber-500 px-3.5 py-2 text-sm font-bold text-slate-900 shadow-md hover:bg-amber-400 transition transform hover:scale-105 cursor-pointer"
        title={t.pwa.installPwaTitle}
      >
        <Download className="w-4 h-4" />
        <span>{t.pwa.installPwa}</span>
      </button>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowGuide(true)}
        className={
          isIOS
            ? 'flex items-center gap-2 rounded-xl bg-amber-500/20 border border-amber-400/40 px-3.5 py-2 text-sm font-bold text-amber-200 hover:bg-amber-500/30 transition cursor-pointer'
            : 'flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-3.5 py-2 text-sm font-semibold text-white hover:bg-white/20 transition cursor-pointer'
        }
        title={t.pwa.installAppTitle}
      >
        {isIOS ? (
          <>
            <Smartphone className="w-4 h-4" />
            <span>{t.pwa.installIos}</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4 text-amber-400" />
            <span>{t.pwa.installApp}</span>
          </>
        )}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold flex items-center gap-2 text-amber-400">
              <Smartphone className="w-6 h-6" />
              {isIOS ? t.pwa.iosModalTitle : t.pwa.genericGuideTitle}
            </h3>
            {isIOS ? (
              <ol className="mt-4 space-y-3 text-sm text-slate-300 list-decimal list-inside">
                <li>{t.pwa.iosStep1}</li>
                <li>{t.pwa.iosStep2}</li>
                <li>{t.pwa.iosStep3}</li>
              </ol>
            ) : (
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                {t.pwa.genericGuideBody}
              </p>
            )}
            <button
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-slate-900 hover:bg-amber-400 transition cursor-pointer"
            >
              {t.pwa.gotIt}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

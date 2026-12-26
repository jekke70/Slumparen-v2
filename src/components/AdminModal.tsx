import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, Save, LogOut, AlertCircle, CheckCircle2, Smartphone } from 'lucide-react';
import { useAppConfig } from '../context/AppConfigContext';
import { CURRENT_APP_ID, MoreAppEntry } from '../data/moreAppsDefaults';
import { isValidPlayStoreUrl } from '../utils/platform';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose }) => {
  const { isAdmin, user, config, saveConfig, signOutAdmin } = useAppConfig();
  const [draftApps, setDraftApps] = useState<MoreAppEntry[]>([]);
  const [draftBuyCoffee, setDraftBuyCoffee] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDraftApps(config.apps.map((a) => ({ ...a })));
    setDraftBuyCoffee(config.buy_coffee);
    setStatus(null);
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !isAdmin) return null;

  const updateAppField = <K extends keyof MoreAppEntry>(
    id: string,
    field: K,
    value: MoreAppEntry[K]
  ) => {
    setDraftApps((prev) => prev.map((app) => (app.id === id ? { ...app, [field]: value } : app)));
  };

  const handleSave = async () => {
    setStatus(null);

    // Client-side validation mirroring firestore.rules
    for (const app of draftApps) {
      const trimmedUrl = app.playStoreUrl.trim();
      if (trimmedUrl && !isValidPlayStoreUrl(trimmedUrl)) {
        setStatus({
          type: 'error',
          message: `Ogiltig Google Play-URL för "${app.name}". Måste börja med https://play.google.com/.`,
        });
        return;
      }
      if (app.enabledOnPlay && !isValidPlayStoreUrl(trimmedUrl)) {
        setStatus({
          type: 'error',
          message: `För att aktivera "${app.name}" på Google Play krävs en giltig https://play.google.com/...-länk.`,
        });
        return;
      }
    }

    setSaving(true);
    try {
      await saveConfig({
        apps: draftApps,
        buy_coffee: draftBuyCoffee,
      });
      setStatus({
        type: 'success',
        message: 'Sparat till Firestore (app_config/more_apps). Ändringarna gäller direkt!',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? `Kunde inte spara: ${error.message}`
            : 'Kunde inte spara konfigurationen till Firestore.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white flex items-center justify-between gap-4 border-b border-emerald-800/60">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2 id="admin-modal-title" className="text-lg sm:text-xl font-black truncate">
                Adminpanel – Fler appar (Google Play)
              </h2>
              <p className="text-xs text-emerald-200 truncate">
                Inloggad som {user?.email} • Firestore: app_config/more_apps
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-bold text-white transition cursor-pointer"
              title="Logga ut"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logga ut</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Stäng"
              className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50 space-y-6">
          {/* Purchase toggles */}
          <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-slate-900">
              <Smartphone className="w-5 h-5 text-emerald-700 shrink-0" />
              <h3 className="text-base font-black">Köpknappsstyrning (Google Play Billing)</h3>
            </div>
            <label className="flex items-start justify-between gap-4 rounded-xl bg-slate-50 border border-slate-200 p-4 cursor-pointer hover:bg-emerald-50/40 transition">
              <div className="space-y-1">
                <div className="font-bold text-sm text-slate-900">
                  buy_coffee (Digital Goods API / Google Play Billing)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Håll avslagen som standard tills appen är godkänd på Google Play och{' '}
                  <code className="bg-slate-200/70 px-1 rounded">/.well-known/assetlinks.json</code>{' '}
                  är verifierad. I Android-appen visas köpknappen endast när denna växlare är PÅ.
                </p>
              </div>
              <input
                type="checkbox"
                checked={draftBuyCoffee}
                onChange={(e) => setDraftBuyCoffee(e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer shrink-0"
              />
            </label>
          </section>

          {/* Apps list */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900">
                Fler appar (Google Play) – {draftApps.length} appar
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                I Android-appen visas bara appar med PÅ + giltig https://play.google.com/…-URL
              </span>
            </div>

            <div className="space-y-3">
              {draftApps.map((app) => {
                const isSelf = app.id === CURRENT_APP_ID;
                const urlTrimmed = app.playStoreUrl.trim();
                const hasInvalidUrl = urlTrimmed.length > 0 && !isValidPlayStoreUrl(urlTrimmed);

                return (
                  <div
                    key={app.id}
                    className={`rounded-2xl bg-white border p-4 shadow-sm space-y-3 ${
                      app.enabledOnPlay && isValidPlayStoreUrl(urlTrimmed)
                        ? 'border-emerald-400'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-black text-sm text-slate-900">{app.name}</h4>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            {app.id}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {app.badge}
                          </span>
                          {isSelf && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                              Denna app
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 truncate">
                          {app.category} • {app.webUrl}
                        </p>
                      </div>

                      <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-xl cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={app.enabledOnPlay}
                          onChange={(e) =>
                            updateAppField(app.id, 'enabledOnPlay', e.target.checked)
                          }
                          className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                        <span>enabledOnPlay</span>
                      </label>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor={`play-url-${app.id}`}
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
                      >
                        playStoreUrl (Google Play)
                      </label>
                      <input
                        id={`play-url-${app.id}`}
                        type="url"
                        value={app.playStoreUrl}
                        onChange={(e) => updateAppField(app.id, 'playStoreUrl', e.target.value)}
                        placeholder="https://play.google.com/store/apps/details?id=org.crazycamper.app..."
                        className={`w-full rounded-xl border px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 ${
                          hasInvalidUrl
                            ? 'border-rose-400 bg-rose-50 focus:ring-rose-500'
                            : 'border-slate-200 bg-slate-50 focus:ring-emerald-500'
                        }`}
                      />
                      {hasInvalidUrl && (
                        <p className="text-[11px] font-semibold text-rose-600">
                          Måste börja med https://play.google.com/
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-4 bg-white border-t border-slate-200 space-y-3">
          {status && (
            <div
              className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition cursor-pointer"
            >
              Stäng
            </button>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-black shadow-md transition cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Sparar…' : 'Spara till Firestore'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

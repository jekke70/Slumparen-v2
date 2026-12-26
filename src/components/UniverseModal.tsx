import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TranslationBundle } from '../i18n/translations';
import { appendLang } from '../utils/url';
import { useAppConfig } from '../context/AppConfigContext';
import { isValidPlayStoreUrl } from '../utils/platform';

type UniverseAppId = keyof TranslationBundle['universe']['apps'];

interface UniverseAppMeta {
  id: UniverseAppId;
  icon: string;
  url: string;
  hostname: string;
  accentGradient: string;
  badgeClass: string;
}

const UNIVERSE_APPS: UniverseAppMeta[] = [
  {
    id: 'campsite-swe',
    icon: '🗺',
    url: 'https://app.crazycamper.org',
    hostname: 'app.crazycamper.org',
    accentGradient: 'from-emerald-500/15 to-teal-500/10',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    id: 'campingcheck',
    icon: '✅',
    url: 'https://campingcheck.crazycamper.org',
    hostname: 'campingcheck.crazycamper.org',
    accentGradient: 'from-sky-500/15 to-cyan-500/10',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  {
    id: 'slumpa',
    icon: '🎲',
    url: 'https://slumpa.crazycamper.org',
    hostname: 'slumpa.crazycamper.org',
    accentGradient: 'from-amber-500/15 to-orange-500/10',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  {
    id: 'quiz',
    icon: '🧠',
    url: 'https://quiz.crazycamper.org',
    hostname: 'quiz.crazycamper.org',
    accentGradient: 'from-violet-500/15 to-purple-500/10',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
  },
  {
    id: 'campingchefen',
    icon: '🏕',
    url: 'https://campingchefen.crazycamper.org',
    hostname: 'campingchefen.crazycamper.org',
    accentGradient: 'from-lime-500/15 to-emerald-500/10',
    badgeClass: 'bg-lime-100 text-lime-800 border-lime-200',
  },
  {
    id: 'packnsurvive',
    icon: '🚐',
    url: 'https://packnsurvive.crazycamper.org',
    hostname: 'packnsurvive.crazycamper.org',
    accentGradient: 'from-rose-500/15 to-amber-500/10',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  {
    id: 'lastvikt',
    icon: '⚖️',
    url: 'https://lastvikt.crazycamper.org',
    hostname: 'lastvikt.crazycamper.org',
    accentGradient: 'from-teal-500/15 to-emerald-500/10',
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
  },
  {
    id: 'resedagbok',
    icon: '📓',
    url: 'https://resedagbok.crazycamper.org',
    hostname: 'resedagbok.crazycamper.org',
    accentGradient: 'from-indigo-500/15 to-blue-500/10',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
  {
    id: 'batteri',
    icon: '⚡',
    url: 'https://batteri.crazycamper.org',
    hostname: 'batteri.crazycamper.org',
    accentGradient: 'from-yellow-500/15 to-amber-500/10',
    badgeClass: 'bg-yellow-100 text-yellow-900 border-yellow-200',
  },
  {
    id: 'koket',
    icon: '🍳',
    url: 'https://koket.crazycamper.org',
    hostname: 'koket.crazycamper.org',
    accentGradient: 'from-orange-500/15 to-red-500/10',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-200',
  },
  {
    id: 'hund',
    icon: '🐕',
    url: 'https://hund.crazycamper.org',
    hostname: 'hund.crazycamper.org',
    accentGradient: 'from-amber-500/15 to-yellow-500/10',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
];

interface UniverseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UniverseModal: React.FC<UniverseModalProps> = ({ isOpen, onClose }) => {
  const { t, lang } = useLanguage();
  const { isAndroidApp, visibleAndroidApps, hasVisibleMoreApps } = useAppConfig();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !hasVisibleMoreApps) return null;

  const currentHostname =
    typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  const hasExactHostMatch = UNIVERSE_APPS.some((app) => currentHostname === app.hostname);

  const metaById = new Map<string, UniverseAppMeta>(UNIVERSE_APPS.map((a) => [a.id, a]));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-5 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="universe-modal-title"
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-900 via-green-800 to-teal-900 text-white flex items-start sm:items-center justify-between gap-4 border-b border-emerald-700/60">
          <div className="space-y-1">
            <span className="inline-block text-[11px] font-black uppercase tracking-widest text-amber-300 bg-amber-400/15 border border-amber-300/30 px-2.5 py-0.5 rounded-full">
              {t.universe.eyebrow}
            </span>
            <h2
              id="universe-modal-title"
              className="text-lg sm:text-2xl font-black leading-snug text-white"
            >
              {t.universe.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label={t.universe.closeAria}
            className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition text-white shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Apps Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50/70">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isAndroidApp
              ? visibleAndroidApps.map((remoteApp) => {
                  const meta = metaById.get(remoteApp.id);
                  const localizedCopy = meta ? t.universe.apps[meta.id] : undefined;
                  const title = localizedCopy?.title || remoteApp.name;
                  const description = localizedCopy?.description || remoteApp.description;
                  const badge = localizedCopy?.badge || remoteApp.badge;
                  const safePlayUrl = remoteApp.playStoreUrl.trim();
                  if (!isValidPlayStoreUrl(safePlayUrl)) return null;

                  return (
                    <a
                      key={remoteApp.id}
                      href={safePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex flex-col justify-between rounded-2xl p-5 bg-white border border-slate-200 hover:border-emerald-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${
                          meta?.accentGradient || 'from-emerald-500/15 to-teal-500/10'
                        } opacity-60 group-hover:opacity-100 transition-opacity`}
                      />

                      <div className="relative space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                            {meta?.icon || '📱'}
                          </div>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-extrabold ${
                              meta?.badgeClass || 'bg-emerald-100 text-emerald-800 border-emerald-200'
                            }`}
                          >
                            {badge}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-black text-slate-900 group-hover:text-emerald-800 transition-colors">
                            {title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {description}
                          </p>
                        </div>
                      </div>

                      <div className="relative mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-400 truncate">
                          Google Play
                        </span>
                        <span className="inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-black transition shadow-sm bg-slate-900 text-white group-hover:bg-emerald-600">
                          {t.universe.openBtn}
                        </span>
                      </div>
                    </a>
                  );
                })
              : UNIVERSE_APPS.map((app) => {
                  const copy = t.universe.apps[app.id];
                  const isHere = hasExactHostMatch
                    ? currentHostname === app.hostname
                    : app.id === 'slumpa';

                  if (isHere) {
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={onClose}
                        className="group relative flex flex-col justify-between rounded-2xl p-5 bg-white border border-emerald-500 ring-2 ring-emerald-500/20 shadow-md text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                      >
                        {/* Subtle top-right gradient tint */}
                        <div
                          className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${app.accentGradient} opacity-60 group-hover:opacity-100 transition-opacity`}
                        />

                        <div className="relative space-y-3">
                          {/* Top row: Icon + Badges */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                              {app.icon}
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-1.5">
                              <span className="inline-flex items-center rounded-full bg-emerald-600 text-white px-2.5 py-1 text-[11px] font-black shadow-sm">
                                {t.universe.youAreHere}
                              </span>
                              <span
                                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-extrabold ${app.badgeClass}`}
                              >
                                {copy.badge}
                              </span>
                            </div>
                          </div>

                          {/* Title & Description */}
                          <div>
                            <h3 className="text-base font-black text-slate-900 group-hover:text-emerald-800 transition-colors">
                              {copy.title}
                            </h3>
                            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {copy.description}
                            </p>
                          </div>
                        </div>

                        {/* Bottom CTA */}
                        <div className="relative mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-slate-400 truncate">
                            {app.hostname}
                          </span>
                          <span className="inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-black transition shadow-sm bg-emerald-600 text-white group-hover:bg-emerald-700">
                            {t.universe.youAreHere}
                          </span>
                        </div>
                      </button>
                    );
                  }

                  return (
                    <a
                      key={app.id}
                      href={appendLang(app.url, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex flex-col justify-between rounded-2xl p-5 bg-white border border-slate-200 hover:border-emerald-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                    >
                      {/* Subtle top-right gradient tint */}
                      <div
                        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${app.accentGradient} opacity-60 group-hover:opacity-100 transition-opacity`}
                      />

                      <div className="relative space-y-3">
                        {/* Top row: Icon + Badges */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                            {app.icon}
                          </div>

                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-extrabold ${app.badgeClass}`}
                            >
                              {copy.badge}
                            </span>
                          </div>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h3 className="text-base font-black text-slate-900 group-hover:text-emerald-800 transition-colors">
                            {copy.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {copy.description}
                          </p>
                        </div>
                      </div>

                      {/* Bottom CTA */}
                      <div className="relative mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-400 truncate">
                          {app.hostname}
                        </span>
                        <span className="inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-black transition shadow-sm bg-slate-900 text-white group-hover:bg-emerald-600">
                          {t.universe.openBtn}
                        </span>
                      </div>
                    </a>
                  );
                })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500 font-medium">
            {t.universe.footerNote}
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition shadow-sm ml-auto cursor-pointer"
          >
            {t.universe.close}
          </button>
        </div>
      </div>
    </div>
  );
};

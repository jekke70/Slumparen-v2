import React from 'react';
import { Compass, Heart } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppConfig } from '../context/AppConfigContext';

interface HeaderProps {
  favoriteCount: number;
  onOpenFavorites: () => void;
  onOpenUniverse: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  favoriteCount,
  onOpenFavorites,
  onOpenUniverse,
  onReset,
}) => {
  const { t } = useLanguage();
  const { hasVisibleMoreApps } = useAppConfig();

  return (
    <header className="bg-gradient-to-r from-emerald-900 via-green-800 to-teal-900 text-white shadow-xl border-b border-green-700/50 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        
        {/* Branding */}
        <button 
          onClick={onReset}
          className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition duration-300 shrink-0">
            <Compass className="w-7 h-7 text-slate-900 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow">
                Crazy Camper
              </span>
              <span className="bg-amber-400 text-slate-900 text-xs font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                {t.countryBadge}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-green-200 font-medium">
              {t.headerSubtitle}
            </p>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Language Switcher with Flags */}
          <LanguageSelector />

          {/* Universe Button (hidden in Android app when no other app is enabled on Play) */}
          {hasVisibleMoreApps && (
            <button
              onClick={onOpenUniverse}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-3.5 py-2 text-xs sm:text-sm font-black text-slate-950 shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t.universeButton}</span>
            </button>
          )}

          {/* Favorites Button */}
          <button
            onClick={onOpenFavorites}
            className="flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 text-sm font-bold text-white transition relative shadow-sm cursor-pointer"
          >
            <Heart className={`w-4 h-4 ${favoriteCount > 0 ? 'text-rose-400 fill-rose-400' : 'text-slate-200'}`} />
            <span className="hidden xs:inline">{t.favoritesButton}</span>
            {favoriteCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                {favoriteCount}
              </span>
            )}
          </button>

          {/* PWA Install */}
          <PWAInstallButton />
        </div>

      </div>
    </header>
  );
};

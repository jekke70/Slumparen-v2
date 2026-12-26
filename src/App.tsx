/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { DESTINATIONS, START_CITIES } from './data/destinations';
import { Destination, FilterState } from './types';
import { calculateDistanceKm } from './utils/geo';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { SlotAnimationModal } from './components/SlotAnimationModal';
import { ResultCard } from './components/ResultCard';
import { FavoritesModal } from './components/FavoritesModal';
import { OfflineBanner } from './components/OfflineBanner';
import { LegalModal } from './components/LegalModals';
import { UniverseModal } from './components/UniverseModal';
import { CoffeeModal } from './components/CoffeeModal';
import { AdminModal } from './components/AdminModal';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AppConfigProvider, useAppConfig } from './context/AppConfigContext';
import { Tent, ShieldCheck } from 'lucide-react';
import { appendLang } from './utils/url';

function CrazyCamperApp() {
  const { t, lang } = useLanguage();
  const { isAndroidApp, hasVisibleMoreApps, config, isAdmin, signInAdmin } = useAppConfig();

  const [filterState, setFilterState] = useState<FilterState>({
    startType: 'city',
    selectedCity: START_CITIES[0], // Stockholm
    maxDriveTime: 99, // Hela Sverige default
    selectedVibes: [] // All vibes
  });

  const [isSpinning, setIsSpinning] = useState(false);
  const [winningDestination, setWinningDestination] = useState<Destination | null>(null);
  
  // Favorites in localStorage
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('crazy_camper_favorites');
      return saved ? JSON.parse(saved) : ['smogen', 'are', 'siljan'];
    } catch {
      return ['smogen', 'are', 'siljan'];
    }
  });

  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isUniverseOpen, setIsUniverseOpen] = useState(false);
  const [isCoffeeOpen, setIsCoffeeOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('crazy_camper_favorites', JSON.stringify(favoriteIds));
    } catch {
      // storage error
    }
  }, [favoriteIds]);

  // Filter destinations based on max drive time and vibes
  const filteredDestinations = useMemo(() => {
    const maxKmMap: Record<number, number> = {
      1: 90,   // ~1 hour (~8-9 mil)
      2: 170,  // ~2 hours (~16-17 mil)
      3: 260,  // ~3 hours (~25-26 mil)
      99: 9999 // Hela Sverige
    };

    const maxKm = maxKmMap[filterState.maxDriveTime] || 9999;

    let result = DESTINATIONS.filter(dest => {
      // Distance check
      const dist = calculateDistanceKm(
        filterState.selectedCity.lat,
        filterState.selectedCity.lng,
        dest.lat,
        dest.lng
      );
      if (dist > maxKm) return false;

      // Vibe check
      if (filterState.selectedVibes.length > 0) {
        if (!filterState.selectedVibes.includes(dest.vibe)) return false;
      }

      return true;
    });

    // Fallback if too restrictive
    if (result.length === 0) {
      result = DESTINATIONS;
    }

    return result;
  }, [filterState]);

  const handleStartSpin = () => {
    setIsSpinning(true);
  };

  const handleSpinComplete = (winner: Destination) => {
    setIsSpinning(false);
    setWinningDestination(winner);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const favoriteDestinations = useMemo(() => {
    return DESTINATIONS.filter(d => favoriteIds.includes(d.id));
  }, [favoriteIds]);

  const handleReset = () => {
    setWinningDestination(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminClick = async () => {
    setAdminAuthError(null);
    if (isAdmin) {
      setIsAdminOpen(true);
      return;
    }
    try {
      await signInAdmin();
      setIsAdminOpen(true);
    } catch (error) {
      setAdminAuthError(
        error instanceof Error ? error.message : 'Kunde inte logga in som administratör.'
      );
    }
  };

  const showCoffeeButton = !isAndroidApp || config.buy_coffee;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-900">
      
      {/* Header */}
      <Header
        favoriteCount={favoriteIds.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenUniverse={() => setIsUniverseOpen(true)}
        onReset={handleReset}
      />

      {/* Hero Intro */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 sm:py-12 space-y-8">
        
        <div className="text-center space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-black uppercase tracking-wider shadow-sm">
              <Tent className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.heroBadge}</span>
            </div>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs sm:text-sm font-black tracking-wide shadow-sm">
              {t.universe.apps.slumpa.badge}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow">
            {t.heroTitle}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto font-medium">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Filters & Spin Control */}
        <Filters
          filterState={filterState}
          onChange={setFilterState}
          onSpin={handleStartSpin}
          isSpinning={isSpinning}
          matchCount={filteredDestinations.length}
        />

        {/* Winning Result Card */}
        {winningDestination && (
          <div className="pt-4" id="result-section">
            <ResultCard
              destination={winningDestination}
              startCity={filterState.selectedCity}
              startType={filterState.startType}
              isFavorite={favoriteIds.includes(winningDestination.id)}
              onToggleFavorite={handleToggleFavorite}
              onSpinAgain={handleStartSpin}
            />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-400 space-y-3">
        <p className="font-bold text-slate-300">
          {t.footer.tagline}
        </p>
        {!isAndroidApp && (
          <p>
            {t.footer.integratedBefore}{' '}
            <a
              href={appendLang('https://app.crazycamper.org', lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 underline font-semibold"
            >
              Campsite Swe
            </a>{' '}
            {t.footer.integratedAfter}
          </p>
        )}
        {(showCoffeeButton || hasVisibleMoreApps) && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            {showCoffeeButton && (
              <button
                onClick={() => setIsCoffeeOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm px-5 py-2.5 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition transform hover:-translate-y-0.5 cursor-pointer border border-amber-300/50"
              >
                <span>{t.coffee.button}</span>
              </button>
            )}
            {hasVisibleMoreApps && (
              <button
                onClick={() => setIsUniverseOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 px-4 py-2.5 text-xs font-bold text-amber-300 transition cursor-pointer"
              >
                <span>{t.universeButton}</span>
              </button>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-1 font-semibold">
          <button
            onClick={() => setLegalModalType('privacy')}
            className="hover:text-amber-400 transition underline cursor-pointer"
          >
            {t.footer.privacy}
          </button>
          <span>•</span>
          <button
            onClick={() => setLegalModalType('terms')}
            className="hover:text-amber-400 transition underline cursor-pointer"
          >
            {t.footer.terms}
          </button>
          {(!isAndroidApp || isAdmin) && (
            <>
              <span>•</span>
              <button
                onClick={() => void handleAdminClick()}
                className="inline-flex items-center gap-1 hover:text-amber-400 transition cursor-pointer text-slate-500"
                title={isAdmin ? 'Öppna adminpanelen' : 'Administratörsinloggning'}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isAdmin ? 'Adminpanel' : 'Admin'}</span>
              </button>
            </>
          )}
        </div>
        {adminAuthError && (
          <p className="text-rose-400 text-[11px] font-semibold">{adminAuthError}</p>
        )}
      </footer>

      {/* Slot Machine Animation Modal */}
      {isSpinning && (
        <SlotAnimationModal
          destinations={filteredDestinations}
          onComplete={handleSpinComplete}
        />
      )}

      {/* Favorites Modal */}
      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favoriteDestinations}
        onSelectDestination={(dest) => {
          setWinningDestination(dest);
          window.scrollTo({ top: 400, behavior: 'smooth' });
        }}
        onRemoveFavorite={handleToggleFavorite}
      />

      {/* Offline Status Banner */}
      <OfflineBanner />

      {/* Legal Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Crazy Camper Universe Modal */}
      <UniverseModal
        isOpen={isUniverseOpen}
        onClose={() => setIsUniverseOpen(false)}
      />

      {/* Coffee Donation Modal */}
      <CoffeeModal
        isOpen={isCoffeeOpen}
        onClose={() => setIsCoffeeOpen(false)}
      />

      {/* Admin Modal (strictly rendered only for verified admin) */}
      {isAdmin && (
        <AdminModal
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppConfigProvider>
        <CrazyCamperApp />
      </AppConfigProvider>
    </LanguageProvider>
  );
}

import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Sparkles, Check, ChevronDown } from 'lucide-react';
import { FilterState, MaxDriveTime, Vibe, StartCity } from '../types';
import { START_CITIES } from '../data/destinations';
import { useLanguage } from '../i18n/LanguageContext';

interface FiltersProps {
  filterState: FilterState;
  onChange: (newState: FilterState) => void;
  onSpin: () => void;
  isSpinning: boolean;
  matchCount: number;
}

const VIBES: { id: Vibe; icon: string }[] = [
  { id: 'Hav & Skärgård', icon: '🌊' },
  { id: 'Djup Skog & Insjö', icon: '🌲' },
  { id: 'Mysig Småstad & Fika', icon: '🏘' },
  { id: 'Fjäll & Vildmark', icon: '🏔' },
];

const DRIVE_TIME_IDS: MaxDriveTime[] = [1, 2, 3, 99];

export const Filters: React.FC<FiltersProps> = ({
  filterState,
  onChange,
  onSpin,
  isSpinning,
  matchCount
}) => {
  const { t } = useLanguage();
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoErrorKey, setGeoErrorKey] = useState<'unsupported' | 'failed' | null>(null);

  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      setGeoErrorKey('unsupported');
      return;
    }

    setGeoLoading(true);
    setGeoErrorKey(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onChange({
          ...filterState,
          startType: 'gps',
          selectedCity: {
            name: 'GPS',
            lat: latitude,
            lng: longitude
          }
        });
        setGeoLoading(false);
      },
      (error) => {
        console.error(error);
        setGeoErrorKey('failed');
        setGeoLoading(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleCitySelect = (city: StartCity) => {
    setGeoErrorKey(null);
    onChange({
      ...filterState,
      startType: 'city',
      selectedCity: city
    });
  };

  const handleDriveTimeSelect = (time: MaxDriveTime) => {
    onChange({
      ...filterState,
      maxDriveTime: time
    });
  };

  const toggleVibe = (vibe: Vibe) => {
    const exists = filterState.selectedVibes.includes(vibe);
    const newVibes = exists
      ? filterState.selectedVibes.filter(v => v !== vibe)
      : [...filterState.selectedVibes, vibe];
    onChange({
      ...filterState,
      selectedVibes: newVibes
    });
  };

  const selectAllVibes = () => {
    onChange({
      ...filterState,
      selectedVibes: []
    });
  };

  const displayStartName =
    filterState.startType === 'gps' ? t.filters.gpsCityName : filterState.selectedCity.name;

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 space-y-8 backdrop-blur-sm">
      
      {/* SECTION 1: STARTPOSITION */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t.filters.startTitle}</span>
          </label>
          <span className="text-xs font-semibold text-slate-500">
            {filterState.startType === 'gps'
              ? t.filters.gpsActive
              : `${t.filters.cityPrefix}: ${filterState.selectedCity.name}`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* GPS Button */}
          <button
            onClick={handleUseGeolocation}
            disabled={geoLoading}
            className={`flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-2xl font-bold text-sm transition shadow-sm border cursor-pointer ${
              filterState.startType === 'gps'
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-emerald-200'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <Navigation className={`w-5 h-5 shrink-0 ${geoLoading ? 'animate-spin' : ''}`} />
            <span>{geoLoading ? t.filters.gpsLoading : t.filters.gpsButton}</span>
          </button>

          {/* City Dropdown selector */}
          <div className="relative">
            <select
              value={filterState.startType === 'city' ? filterState.selectedCity.name : ''}
              onChange={(e) => {
                const found = START_CITIES.find(c => c.name === e.target.value);
                if (found) handleCitySelect(found);
              }}
              aria-label={t.filters.citySelectAria}
              className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 pr-10 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition cursor-pointer shadow-sm"
            >
              <option value="" disabled>{t.filters.cityPlaceholder}</option>
              {START_CITIES.map(city => (
                <option key={city.name} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-5 h-5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {geoErrorKey && (
          <p className="mt-2 text-xs font-semibold text-rose-600 bg-rose-50 p-2 rounded-xl">
            {geoErrorKey === 'unsupported' ? t.filters.gpsUnsupported : t.filters.gpsError}
          </p>
        )}
      </div>

      {/* SECTION 2: MAX KÖRTID */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t.filters.driveTimeTitle}</span>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DRIVE_TIME_IDS.map((dtId) => {
            const dt = t.filters.driveTimes[dtId];
            const isSelected = filterState.maxDriveTime === dtId;
            return (
              <button
                key={dtId}
                onClick={() => handleDriveTimeSelect(dtId)}
                className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-md shadow-emerald-200 scale-102 ring-2 ring-emerald-500/30'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <span className="font-extrabold text-sm sm:text-base">{dt.label}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${isSelected ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-200/80 text-slate-600'}`}>
                  {dt.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: HELGSTÄMNING */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t.filters.vibeTitle}</span>
          </label>
          <button
            onClick={selectAllVibes}
            className={`text-xs font-bold px-2.5 py-1 rounded-xl transition cursor-pointer ${
              filterState.selectedVibes.length === 0
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t.filters.allVibes(VIBES.length)}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {VIBES.map(v => {
            const isSelected = filterState.selectedVibes.length === 0 || filterState.selectedVibes.includes(v.id);
            const isExplicitlySelected = filterState.selectedVibes.includes(v.id);
            return (
              <button
                key={v.id}
                onClick={() => toggleVibe(v.id)}
                className={`p-3.5 rounded-2xl border text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                  isExplicitlySelected
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-500/20 shadow-sm'
                    : isSelected && filterState.selectedVibes.length === 0
                    ? 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                    : 'bg-slate-50/50 border-slate-200/60 text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="text-xl">{v.icon}</span>
                  <span className="font-bold text-xs sm:text-sm truncate">{t.filters.vibes[v.id]}</span>
                </div>
                <div className={`w-5 h-5 rounded-lg flex items-center justify-center border transition shrink-0 ${
                  isExplicitlySelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'
                }`}>
                  {isExplicitlySelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* BIG SPIN ACTION BUTTON */}
      <div className="pt-2">
        <button
          onClick={onSpin}
          disabled={isSpinning}
          className="w-full relative group overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-5 text-white shadow-xl shadow-amber-500/20 hover:shadow-2xl hover:shadow-amber-500/30 transform hover:-translate-y-0.5 active:translate-y-0 transition duration-300 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition duration-300" />
          <div className="relative flex items-center justify-center gap-3">
            <span className="text-2xl sm:text-3xl animate-bounce">🚐💨</span>
            <span className="text-lg sm:text-xl font-black tracking-wide uppercase drop-shadow">
              {isSpinning ? t.filters.spinButtonSpinning : t.filters.spinButton}
            </span>
          </div>
          <div className="mt-1 text-xs font-semibold text-amber-100 text-center">
            {t.filters.matchCount(matchCount, displayStartName)}
          </div>
        </button>
      </div>

    </div>
  );
};

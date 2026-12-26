import React, { useState } from 'react';
import { Destination, StartCity } from '../types';
import { calculateDistanceKm, kmToMil, estimateDriveTime } from '../utils/geo';
import { MapPin, Clock, Heart, RotateCw, Share2, ExternalLink, Coffee, Sparkles, Check } from 'lucide-react';
import { WeatherWidget } from './WeatherWidget';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedDestination } from '../i18n/getLocalizedDestination';
import { appendLang } from '../utils/url';
import { useAppConfig } from '../context/AppConfigContext';

interface ResultCardProps {
  destination: Destination;
  startCity: StartCity;
  startType: 'gps' | 'city';
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSpinAgain: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  destination,
  startCity,
  startType,
  isFavorite,
  onToggleFavorite,
  onSpinAgain
}) => {
  const { lang, t } = useLanguage();
  const { isAndroidApp } = useAppConfig();
  const [copied, setCopied] = useState(false);

  const localized = getLocalizedDestination(destination, lang);

  const distanceKm = calculateDistanceKm(startCity.lat, startCity.lng, destination.lat, destination.lng);
  const distanceMil = kmToMil(distanceKm);
  const driveTime = estimateDriveTime(distanceKm, lang);
  const displayStartName = startType === 'gps' ? t.filters.gpsCityName : startCity.name;

  // Campsite Swe URL format (keeps exact Swedish place name and GPS coordinates intact):
  const campsiteUrl = appendLang(
    `https://app.crazycamper.org?lat=${destination.lat}&lng=${destination.lng}&zoom=13&spot=${encodeURIComponent(destination.name)}`,
    lang
  );

  // Derive category (camping, stellplatz, or fricamping) for Resedagboken
  const highlightLower = destination.campsiteHighlight.toLowerCase();
  const diaryType: 'camping' | 'stellplatz' | 'fricamping' =
    highlightLower.includes('vildmark') || highlightLower.includes('skogsbryn')
      ? 'fricamping'
      : highlightLower.includes('camping')
      ? 'camping'
      : highlightLower.includes('ställplats')
      ? 'stellplatz'
      : destination.vibe === 'Fjäll & Vildmark'
      ? 'fricamping'
      : 'stellplatz';

  const diaryName = `${destination.name}, ${destination.province}`;
  const diaryUrl = appendLang(
    `https://resedagbok.crazycamper.org/?name=${encodeURIComponent(diaryName)}&lat=${destination.lat}&lng=${destination.lng}&type=${diaryType}`,
    lang
  );

  const handleShare = () => {
    const shareLink = isAndroidApp ? '' : campsiteUrl;
    const rawText = t.result.shareText(destination.name, distanceMil, distanceKm, driveTime, shareLink);
    const text = isAndroidApp ? rawText.split('\n\n')[0].trim() : rawText.trim();
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transition-all duration-300 transform animate-fade-in">
      
      {/* Top Banner / Image */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transform hover:scale-105 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-emerald-600 text-white text-xs font-black px-3 py-1.5 rounded-xl shadow-md uppercase tracking-wider">
              {destination.province}
            </span>
            <span className="bg-amber-400 text-slate-900 text-xs font-black px-3 py-1.5 rounded-xl shadow-md">
              {t.filters.vibes[destination.vibe]}
            </span>
          </div>

          {/* Favorite Heart Toggle */}
          <button
            onClick={() => onToggleFavorite(destination.id)}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-lg transition transform hover:scale-110 shrink-0 cursor-pointer ${
              isFavorite
                ? 'bg-rose-500 text-white shadow-rose-500/30'
                : 'bg-slate-900/60 text-white hover:bg-slate-900/80'
            }`}
            title={isFavorite ? t.result.removeFavoriteTitle : t.result.addFavoriteTitle}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{t.result.winnerBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black drop-shadow-md">
            {destination.name}
          </h2>
        </div>
      </div>

      {/* Content body */}
      <div className="p-6 sm:p-8 space-y-6">
        
        {/* Distance & Drive Time Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 text-center">
          <div>
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{t.result.startPoint}</div>
            <div className="text-sm sm:text-base font-black text-slate-900 mt-0.5 truncate">{displayStartName}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{t.result.distance}</div>
            <div className="text-sm sm:text-base font-black text-emerald-900 mt-0.5">
              {t.result.formatDistance(distanceMil, distanceKm)}
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{t.result.driveTime}</div>
            <div className="text-sm sm:text-base font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>{driveTime}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>{t.result.whatToDo}</span>
          </h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {localized.description}
          </p>
        </div>

        {/* Local Tip */}
        <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-900 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-black text-amber-900 uppercase tracking-wider">{t.result.localTip}</h4>
            <p className="text-xs sm:text-sm text-amber-950 font-medium mt-1">
              {localized.tip}
            </p>
          </div>
        </div>

        {/* Recommended Campsite Highlight */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">{t.result.recommendedSpot}</span>
            <div className="text-sm font-black text-slate-900">{localized.campsiteHighlight}</div>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-xl shrink-0">
            {t.result.topRated}
          </span>
        </div>

        {/* Live Weather Forecast */}
        <WeatherWidget lat={destination.lat} lng={destination.lng} />

        {/* ACTION BUTTONS */}
        <div className="space-y-3 pt-2">
          
          {/* 1. Huvudknapp (Grön) -> Campsite Swe (web only) */}
          {!isAndroidApp && (
            <a
              href={campsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white p-4 font-black text-base shadow-xl shadow-emerald-600/20 transform hover:-translate-y-0.5 transition text-center"
            >
              <span>{t.result.openCampsiteSwe}</span>
              <ExternalLink className="w-5 h-5 shrink-0" />
            </a>
          )}

          <div className={`grid grid-cols-1 ${!isAndroidApp ? 'sm:grid-cols-2' : ''} gap-3`}>
            {/* 2. Spara i Resedagboken (web only) */}
            {!isAndroidApp && (
              <a
                href={diaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white p-3.5 font-extrabold text-sm shadow-lg shadow-indigo-600/20 transform hover:-translate-y-0.5 transition text-center"
              >
                <span>{t.result.saveInDiary}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}

            {/* 3. Dela med resesällskapet */}
            <button
              onClick={handleShare}
              className={`flex items-center justify-center gap-2 rounded-2xl p-3.5 font-bold text-sm transition cursor-pointer ${
                copied
                  ? 'bg-emerald-500 text-white'
                  : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.result.shareCopied}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{t.result.shareButton}</span>
                </>
              )}
            </button>
          </div>

          {/* 4. Snurra igen */}
          <button
            onClick={onSpinAgain}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 p-3.5 font-bold text-sm transition cursor-pointer"
          >
            <RotateCw className="w-4 h-4 text-emerald-600" />
            <span>{t.result.spinAgain}</span>
          </button>

        </div>

      </div>

    </div>
  );
};

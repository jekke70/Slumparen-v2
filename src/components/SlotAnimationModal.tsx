import React, { useEffect, useState } from 'react';
import { Destination } from '../types';
import { soundFx } from '../utils/audio';
import { Compass, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface SlotAnimationModalProps {
  destinations: Destination[];
  onComplete: (winner: Destination) => void;
}

export const SlotAnimationModal: React.FC<SlotAnimationModalProps> = ({
  destinations,
  onComplete
}) => {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  useEffect(() => {
    if (destinations.length === 0) return;

    let elapsed = 0;
    const duration = 1500; // 1.5 seconds
    const intervalTime = 80;
    const currentInterval = intervalTime;

    const timer = setInterval(() => {
      elapsed += currentInterval;
      
      const randomIndex = Math.floor(Math.random() * destinations.length);
      setCurrentIndex(randomIndex);
      soundFx.playTick();

      if (elapsed >= duration - 300) {
        setIsFinishing(true);
      }

      if (elapsed >= duration) {
        clearInterval(timer);
        const winner = destinations[randomIndex];
        soundFx.playWinFanfare();
        onComplete(winner);
      }
    }, currentInterval);

    return () => clearInterval(timer);
  }, [destinations, onComplete]);

  const current = destinations[currentIndex] || destinations[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="w-full max-w-lg rounded-3xl bg-white border border-slate-100 shadow-2xl p-8 text-center space-y-6 relative overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-xl animate-spin-slow">
          <Compass className="w-10 h-10 animate-pulse text-amber-300" />
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.slot.badge}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {isFinishing ? t.slot.finishing : t.slot.spinning}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {t.slot.subtitle}
          </p>
        </div>

        {/* Cycling Destination Preview Card */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 transition-all duration-75 shadow-inner">
          <div className="relative h-48 rounded-xl overflow-hidden mb-3 shadow">
            <img
              src={current?.image}
              alt={current?.name}
              className="w-full h-full object-cover transform scale-105 transition duration-200"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
              <span className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                {current?.province}
              </span>
            </div>
          </div>
          <h3 className="text-xl font-black text-slate-900">{current?.name}</h3>
          <p className="text-xs font-bold text-emerald-700 mt-0.5">
            {current ? t.filters.vibes[current.vibe] : ''}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-bold text-slate-400">{t.slot.calculating}</span>
        </div>

      </div>
    </div>
  );
};

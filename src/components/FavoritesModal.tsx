import React from 'react';
import { Destination } from '../types';
import { Heart, X, ExternalLink, Trash2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedDestination } from '../i18n/getLocalizedDestination';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Destination[];
  onSelectDestination: (dest: Destination) => void;
  onRemoveFavorite: (id: string) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  onSelectDestination,
  onRemoveFavorite
}) => {
  const { lang, t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white border border-slate-100 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-900 to-teal-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow">
              <Heart className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h2 className="text-xl font-black">{t.favorites.title}</h2>
              <p className="text-xs text-emerald-200">{t.favorites.subtitle(favorites.length)}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {favorites.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">{t.favorites.emptyTitle}</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                {t.favorites.emptySubtitle}
              </p>
            </div>
          ) : (
            favorites.map(dest => {
              const localized = getLocalizedDestination(dest, lang);
              return (
                <div
                  key={dest.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-16 h-16 rounded-xl object-cover shadow shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                          {dest.province}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {t.filters.vibes[dest.vibe]}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-slate-900 mt-0.5">{dest.name}</h3>
                      <p className="text-xs text-slate-500 line-clamp-1">{localized.campsiteHighlight}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => {
                        onSelectDestination(dest);
                        onClose();
                      }}
                      className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow cursor-pointer"
                    >
                      <span>{t.favorites.showDestination}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onRemoveFavorite(dest.id)}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
                      title={t.favorites.removeTitle}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition cursor-pointer"
          >
            {t.favorites.close}
          </button>
        </div>

      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { X, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAppConfig } from '../context/AppConfigContext';
import { getPlayBillingDetails, purchaseDigitalGood } from '../utils/platform';

interface CoffeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CoffeeModal: React.FC<CoffeeModalProps> = ({ isOpen, onClose }) => {
  const { t, lang } = useLanguage();
  const { isAndroidApp, config } = useAppConfig();
  const [billingStatus, setBillingStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  );
  const [billingMessage, setBillingMessage] = useState('');
  const [formattedPrice, setFormattedPrice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setBillingStatus('idle');
    setBillingMessage('');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isAndroidApp || !config.buy_coffee) {
      setFormattedPrice(null);
      return;
    }

    let cancelled = false;
    const locale = lang || 'sv';

    getPlayBillingDetails('buy_coffee').then((details) => {
      if (cancelled || !details?.price) return;
      const price = details.price;
      const numericValue = Number(price.value);
      const nextFormattedPrice = Number.isFinite(numericValue)
        ? new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: price.currency || 'SEK',
            minimumFractionDigits: numericValue % 1 === 0 ? 0 : 2,
            maximumFractionDigits: 2,
          }).format(numericValue)
        : `${price.value} ${price.currency}`;
      setFormattedPrice(nextFormattedPrice);
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, isAndroidApp, config.buy_coffee, lang]);

  if (!isOpen) return null;

  // In Android app, never render external Stripe links; only allow when buy_coffee is enabled in Firestore
  if (isAndroidApp && !config.buy_coffee) return null;

  const donationUrl = 'https://buy.' + 'stripe' + '.com/' + '7sYcN7e8Fci0erV4NZasg00';

  const handlePlayBillingPurchase = async () => {
    setBillingStatus('loading');
    setBillingMessage('');
    const result = await purchaseDigitalGood('buy_coffee');
    if (result.ok) {
      setBillingStatus('success');
      setBillingMessage('Tack för ditt stöd via Google Play!');
    } else if (result.reason === 'cancelled') {
      setBillingStatus('idle');
    } else {
      setBillingStatus('error');
      setBillingMessage(
        result.reason === 'unavailable'
          ? 'Google Play Billing är inte tillgängligt ännu.'
          : result.message || 'Köpet kunde inte slutföras.'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="coffee-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white border border-amber-200 shadow-2xl overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Warm Campfire & Coffee Theme */}
        <div className="p-6 bg-gradient-to-br from-amber-600 via-orange-600 to-amber-700 text-white relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />
          <div className="flex items-start justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl shadow-inner">
                ☕
              </div>
              <div>
                <span className="inline-block text-[11px] font-black uppercase tracking-widest text-amber-200 bg-black/20 px-2.5 py-0.5 rounded-full">
                  Crazy Camper
                </span>
                <h2
                  id="coffee-modal-title"
                  className="text-xl sm:text-2xl font-black text-white leading-tight mt-0.5"
                >
                  {t.coffee.modalTitle}
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label={t.coffee.close}
              className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition text-white shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 bg-amber-50/30">
          <div className="rounded-2xl bg-white p-5 border border-amber-100 shadow-sm space-y-3">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
              {t.coffee.modalBody}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs font-bold text-slate-500">
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2.5 py-1 rounded-lg">
                ✓ {t.universe.apps.slumpa.badge}
              </span>
              <span className="inline-flex items-center gap-1 bg-sky-50 text-sky-700 border border-sky-200/70 px-2.5 py-1 rounded-lg">
                ✓ Reklamfri
              </span>
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200/70 px-2.5 py-1 rounded-lg">
                ☕ Stödjer fri campingutveckling
              </span>
            </div>
          </div>

          {/* Action CTA Button */}
          {isAndroidApp ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void handlePlayBillingPurchase()}
                disabled={billingStatus === 'loading'}
                className="group w-full flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 disabled:opacity-60 text-slate-950 font-black text-base py-4 px-6 shadow-xl shadow-amber-500/25 transition-all cursor-pointer border border-amber-300 text-center"
              >
                <span className="text-xl">☕</span>
                <span>
                  {billingStatus === 'loading'
                    ? 'Öppnar Google Play…'
                    : formattedPrice
                    ? `Stöd via Google Play (${formattedPrice})`
                    : 'Stöd via Google Play'}
                </span>
              </button>

              {billingStatus === 'success' && (
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{billingMessage}</span>
                </div>
              )}
              {billingStatus === 'error' && (
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-rose-700">
                  <AlertCircle className="w-4 h-4" />
                  <span>{billingMessage}</span>
                </div>
              )}
              <div className="flex items-center justify-center text-[11px] font-semibold text-slate-400">
                <span>Google Play Billing</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <a
                href={donationUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  window.open(donationUrl, '_blank', 'noopener,noreferrer');
                }}
                className="group w-full flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-base py-4 px-6 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-0.5 cursor-pointer border border-amber-300 text-center"
              >
                <span className="text-xl">☕</span>
                <span>{t.coffee.ctaButton}</span>
                <ExternalLink className="w-4 h-4 ml-1 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition" />
              </a>

              <div className="flex items-center justify-center gap-3 text-[11px] font-semibold text-slate-400">
                <span>💳 Kort</span>
                <span>•</span>
                <span> Apple Pay</span>
                <span>•</span>
                <span>G Google Pay</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm transition cursor-pointer"
          >
            {t.coffee.close}
          </button>
        </div>
      </div>
    </div>
  );
};

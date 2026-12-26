const ANDROID_APP_FLAG_KEY = 'cc_is_android_app';
const PLAY_BILLING_METHOD = 'https://play.google.com/billing';

interface DigitalGoodsDetails {
  itemId: string;
  title?: string;
  description?: string;
  price?: {
    currency: string;
    value: string;
  };
}

interface DigitalGoodsService {
  getDetails: (itemIds: string[]) => Promise<DigitalGoodsDetails[]>;
  listPurchases?: () => Promise<Array<{ itemId: string; purchaseToken: string }>>;
  consume?: (purchaseToken: string) => Promise<void>;
}

declare global {
  interface Window {
    getDigitalGoodsService?: (paymentMethod: string) => Promise<DigitalGoodsService>;
    AndroidBridge?: unknown;
    ReactNativeWebView?: unknown;
  }
}

/**
 * Returns true when running inside the Android TWA / Play Store wrapper app
 * (org.crazycamper.app.slumpa) or an Android WebView shell.
 * Regular mobile/desktop web browsers always return false.
 */
export function isRunningInAndroidApp(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    // 1. Check cached flag within session (preserves detection across internal navigations)
    if (window.sessionStorage?.getItem(ANDROID_APP_FLAG_KEY) === '1') {
      return true;
    }

    // 2. TWA package referrer (most reliable Android Play Store signal)
    const referrer = typeof document !== 'undefined' ? document.referrer : '';
    if (referrer && referrer.startsWith('android-app://')) {
      try {
        window.sessionStorage?.setItem(ANDROID_APP_FLAG_KEY, '1');
      } catch {
        // ignore storage errors
      }
      return true;
    }

    // 3. Optional explicit launch query param for TWA start_url
    const params = new URLSearchParams(window.location.search);
    const source = params.get('source')?.toLowerCase();
    const platform = params.get('platform')?.toLowerCase();
    if (
      source === 'twa' ||
      platform === 'android' ||
      params.get('twa') === '1' ||
      params.get('android_app') === '1'
    ) {
      try {
        window.sessionStorage?.setItem(ANDROID_APP_FLAG_KEY, '1');
      } catch {
        // ignore storage errors
      }
      return true;
    }

    // 4. Android WebView / native bridge / Digital Goods Billing API presence
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
    const isAndroidWebView = /;\s*wv\)/i.test(ua);
    if (isAndroidWebView || Boolean(window.AndroidBridge) || Boolean(window.ReactNativeWebView)) {
      return true;
    }

    // Chrome exposes getDigitalGoodsService exclusively inside TWA / Play Store installed apps
    if (typeof window.getDigitalGoodsService === 'function' && /android/i.test(ua)) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

/**
 * Validates that a URL is strictly an https://play.google.com/... store URL.
 */
export function isValidPlayStoreUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith('https://play.google.com/')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && parsed.hostname === 'play.google.com';
  } catch {
    return false;
  }
}

export interface PlayBillingResult {
  ok: boolean;
  reason?: 'unavailable' | 'cancelled' | 'error';
  message?: string;
}

/**
 * Checks whether Google Play Digital Goods Billing is currently available in this runtime.
 */
export async function getPlayBillingDetails(sku: string): Promise<DigitalGoodsDetails | null> {
  if (typeof window === 'undefined' || typeof window.getDigitalGoodsService !== 'function') {
    return null;
  }
  try {
    const service = await window.getDigitalGoodsService(PLAY_BILLING_METHOD);
    if (!service) return null;
    const details = await service.getDetails([sku]);
    return details && details.length > 0 ? details[0] : null;
  } catch {
    return null;
  }
}

/**
 * Initiates a Google Play Billing purchase via the Digital Goods API + Payment Request API.
 * Only used inside the Android TWA app when enabled in Firestore app_config/more_apps.
 */
export async function purchaseDigitalGood(sku: string): Promise<PlayBillingResult> {
  if (
    typeof window === 'undefined' ||
    typeof window.getDigitalGoodsService !== 'function' ||
    typeof window.PaymentRequest !== 'function'
  ) {
    return { ok: false, reason: 'unavailable' };
  }

  try {
    const service = await window.getDigitalGoodsService(PLAY_BILLING_METHOD);
    if (!service) {
      return { ok: false, reason: 'unavailable' };
    }

    const detailsList = await service.getDetails([sku]);
    if (!detailsList || detailsList.length === 0) {
      return { ok: false, reason: 'unavailable' };
    }

    const item = detailsList[0];
    const request = new PaymentRequest(
      [
        {
          supportedMethods: PLAY_BILLING_METHOD,
          data: { sku },
        },
      ],
      {
        total: {
          label: item.title || 'Crazy Camper',
          amount: item.price || { currency: 'SEK', value: '0.00' },
        },
      }
    );

    const response = await request.show();
    const token = (response.details as { purchaseToken?: string } | undefined)?.purchaseToken;
    if (token && typeof service.consume === 'function') {
      await service.consume(token);
    }
    await response.complete('success');
    return { ok: true };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return { ok: false, reason: 'cancelled' };
    }
    return {
      ok: false,
      reason: 'error',
      message: error instanceof Error ? error.message : String(error),
    };
  }
}

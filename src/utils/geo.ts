import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

/**
 * Calculate distance in km between two lat/lng points using Haversine formula
 */
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const straightKm = R * c;
  
  // Real road distance factor in Sweden is roughly 1.25x straight line
  return Math.round(straightKm * 1.25);
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

/**
 * Convert km to mil (1 mil = 10 km)
 */
export function kmToMil(km: number): number {
  return Math.round((km / 10) * 10) / 10;
}

/**
 * Estimate drive time string from km (assuming average speed ~75 km/h)
 */
export function estimateDriveTime(km: number, lang: Language = 'sv'): string {
  const avgSpeedKmh = 75;
  const hoursDecimal = km / avgSpeedKmh;
  const hours = Math.floor(hoursDecimal);
  const minutes = Math.round((hoursDecimal - hours) * 60);
  const geo = TRANSLATIONS[lang].geo;

  if (hours === 0) {
    return geo.approxMin(Math.max(15, Math.round(minutes / 5) * 5));
  } else if (minutes < 15) {
    return geo.approxHours(hours);
  } else if (minutes > 45) {
    return geo.approxHours(hours + 1);
  } else {
    return geo.approxHoursMin(hours, minutes);
  }
}

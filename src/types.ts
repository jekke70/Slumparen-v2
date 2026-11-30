export type Language = 'sv' | 'en' | 'de' | 'nl' | 'fr' | 'it' | 'es';

export type Vibe = 'Hav & Skärgård' | 'Djup Skog & Insjö' | 'Mysig Småstad & Fika' | 'Fjäll & Vildmark';

export interface Destination {
  id: string;
  name: string;
  province: string;
  lat: number;
  lng: number;
  vibe: Vibe;
  description: string;
  tip: string;
  image: string;
  campsiteHighlight: string;
}

export interface StartCity {
  name: string;
  lat: number;
  lng: number;
}

export type MaxDriveTime = 1 | 2 | 3 | 99; // 99 means Hela Sverige

export interface FilterState {
  startType: 'gps' | 'city';
  selectedCity: StartCity;
  maxDriveTime: MaxDriveTime;
  selectedVibes: Vibe[];
}

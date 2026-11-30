import { Destination, Language } from '../types';
import { DESTINATIONS_DE, DESTINATIONS_EN, DestinationText } from './destinations_en_de';
import { DESTINATIONS_FR, DESTINATIONS_NL } from './destinations_nl_fr';
import { DESTINATIONS_ES, DESTINATIONS_IT } from './destinations_it_es';

const MAP_BY_LANG: Partial<Record<Language, Record<string, DestinationText>>> = {
  en: DESTINATIONS_EN,
  de: DESTINATIONS_DE,
  nl: DESTINATIONS_NL,
  fr: DESTINATIONS_FR,
  it: DESTINATIONS_IT,
  es: DESTINATIONS_ES,
};

export function getLocalizedDestination(dest: Destination, lang: Language): DestinationText {
  if (lang === 'sv') {
    return {
      description: dest.description,
      tip: dest.tip,
      campsiteHighlight: dest.campsiteHighlight,
    };
  }
  const translated = MAP_BY_LANG[lang]?.[dest.id];
  if (translated) {
    return translated;
  }
  return {
    description: dest.description,
    tip: dest.tip,
    campsiteHighlight: dest.campsiteHighlight,
  };
}

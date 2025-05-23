import { arrayToKeyedObject } from '@/assets/utils';
import { mergeItems } from './mergeItems'

export const mergeTranslations = (lang, data, path) => {
  switch (path) {
    case 'scroller.courses.cards': {
      const merged = mergeItems(lang.cards, data.cards, path);
      return {
        ...data,
        ...lang,
        cards: merged
      };
    }
    case 'nav.menu.public':
    case 'nav.menu.auth':
    case 'footer.section':
    case 'social.icon':
    case 'hero.slide':
      return mergeItems(lang, data, path);
    case 'nav.icon.public':
    case 'nav.icon.auth': {
      const mergedItems = mergeItems(lang, data, path);
      return arrayToKeyedObject(mergedItems, 'type');
    };
    default:
      console.warn(`No specific merge logic for translation path: ${path}, returning app data array.`);
      return data;  // fallback: just return appData array if no custom logic
  }
};

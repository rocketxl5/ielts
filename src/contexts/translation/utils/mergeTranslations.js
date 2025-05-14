import { arrayToKeyedObject, mapObjectToArray } from '@/assets/utils';
import { mergeItems } from './mergeItems'

export const mergeTranslations = (lang, data, path) => {
  // Convert langArray (if object) to array
  if (!Array.isArray(lang)) {
    // console.warn('lang is not an array, attempting conversion...');
    lang = mapObjectToArray(lang, data);  // Convert langObject to array
  }
  // Check if data is array
  if (!Array.isArray(data)) {
    console.warn(`Expected array for data but got: ${typeof data}`);
    return lang || [];  // Return langArray or empty array if data isn't valid
  }

  switch (path) {
    case 'nav.menu.public':
    case 'nav.menu.auth':
    case 'footer.section':
    case 'social.icon':
      return mergeItems(lang, data, path);

    case 'nav.icon.public':
    case 'nav.icon.auth': {
      const mergedItems = mergeItems(lang, data, path);
      return arrayToKeyedObject(mergedItems, 'type');
    }
    // case 'footer.sections': {
    //   return mergeItems(lang, data, path, true)
    // }
    default:
      console.warn(`No specific merge logic for translation path: ${path}, returning app data array.`);
      return data;  // fallback: just return appData array if no custom logic
  }
};

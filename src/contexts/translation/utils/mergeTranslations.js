import { arrayToKeyedObject, mapObjectToArray } from '@/assets/utils';
import { mergeItems } from './mergeItems'

export const mergeTranslations = (lang, data, type) => {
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

  switch (type) {
    case 'nav.menu.public':
    case 'nav.menu.auth':
        return mergeItems(lang, data, type, true);

    case 'nav.icon.public': {
        const mergedArray = mergeItems(lang, data, type, false);
       return arrayToKeyedObject(mergedArray, 'type');
    }

    default:
      console.warn(`No specific merge logic for arrayType: ${type}, returning app data array.`);
      return data;  // fallback: just return appData array if no custom logic
  }
};

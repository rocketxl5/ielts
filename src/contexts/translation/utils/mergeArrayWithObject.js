/**
 * Merge an array (from data) with an object (from language).
 * 
 * This is used when the data.json structure is an array of items with a `type` property,
 * and the language JSON is an object keyed by that type.
 * 
 * @param {Array} dataArray - The data array (e.g., menu, cards, icons).
 * @param {Object} langObject - The language object keyed by type.
 * @returns {Array} - The merged array.
 */
import { mergeTranslations } from './mergeTranslations';

export const mergeArrayWithObject = (dataArray, langObject) => {
  if (!Array.isArray(dataArray) || typeof langObject !== 'object') {
    console.warn('mergeArrayWithObject received invalid inputs');
    return dataArray;
  }

  return dataArray.map(item => {
    const key = item.type;
    const langEntry = langObject?.[key];

    if (!langEntry) {
      return item;
    }

    return mergeTranslations(langEntry, item);
  });
};

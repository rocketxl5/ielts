/**
 * Recursively merge language (translations) with data (app content).
 * 
 * Handles:
 *  - Object ↔ Object (deep merge)
 *  - Array ↔ Array (positional merge)
 *  - Array ↔ Object (match by `type` key)
 * 
 * Fallback priority:
 *  → language > data
 * 
 * @param {any} lang - The language source (usually an object, but could be primitive).
 * @param {any} data - The data source (usually an object, but could be primitive).
 * @returns {any} - The deeply merged result.
 */

import { isPlainObject, mergeArrayWithObject } from './index';

export const mergeTranslations = (lang, data) => {
  // 1️⃣ Both are arrays → merge positionally by index
  if (Array.isArray(data) && Array.isArray(lang)) {
    return mergeArrayWithArray(data, lang);
  }

  // 2️⃣ Data is array, Lang is object → merge by `type` keys
  if (Array.isArray(data) && isPlainObject(lang)) {
    return mergeArrayWithObject(data, lang);
  }

  // 3️⃣ Both are plain objects → deep merge by keys
  if (isPlainObject(data) && isPlainObject(lang)) {
    const result = { ...data }; // Start with data as the base

    for (const key in lang) {
      if (key in data) {
        // If key exists in both, recursively merge it
        result[key] = mergeTranslations(lang[key], data[key]);
      } else {
        // If key only exists in lang, take it as-is
        result[key] = lang[key];
      }
    }

    return result;
  }

  // 4️⃣ Fallback for primitives (string, number, boolean, null) or mismatched types
  // → Prioritize lang if it exists, otherwise data
  return lang ?? data;
};

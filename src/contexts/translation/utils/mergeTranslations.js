import { joinPath, mergeItems, recursiveMerge } from './index';
import { deepMergeObjects, isObject, mergeObjects } from '@utils';

export const mergeTranslations = (langData, baseData, path = '') => {
  console.log(path);

  if (Array.isArray(baseData)) {
    return baseData.map(baseItem => {
      const langItem = Array.isArray(langData)
        ? langData.find(langObj => langObj.type === baseItem.type) || {}
        : langData[baseItem.type] || {};

      const mergedItem = {
        ...baseItem,
        ...langItem,
      };

      // Auto-detect keys in `baseItem` whose values are arrays of objects
      Object.keys(baseItem).forEach(key => {
        if (
          Array.isArray(baseItem[key]) &&
          baseItem[key].every(child => typeof child === 'object' && child !== null)
        ) {
          mergedItem[key] = recursiveMerge(langItem[key], baseItem[key], joinPath(path, key));
        }
        else if (
          typeof baseItem[key] === 'object' &&
          baseItem[key] !== null &&
          !Array.isArray(baseItem[key])
        ) {
          // Use deepMergeObjects for nested plain objects
          mergedItem[key] = deepMergeObjects(baseItem[key], langItem[key] || {});
        }

      });

      return mergedItem;
    });
  }


  if (isObject(baseData) && isObject(langData)) {
    const result = { ...baseData, ...langData };

    Object.keys(baseData).forEach(key => {
      const baseValue = baseData[key];
      const langValue = langData[key];

      if (Array.isArray(baseValue)) {
        // Recursively merge arrays of objects
        result[key] = mergeTranslations(langValue, baseValue, path);
      } else if (isObject(baseValue)) {
        // Deep merge nested objects
        result[key] = mergeObjects(baseValue, langValue || {});
      } else {
        // Primitive value: lang overrides base
        result[key] = langValue ?? baseValue;
      }
    });

    return result;
  }



};


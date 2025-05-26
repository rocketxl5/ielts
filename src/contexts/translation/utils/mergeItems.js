import { recursiveMerge } from './recursiveMerge';
import { deepMergeObjects, isObject } from '@/assets/utils';
export const mergeItems = (langData, baseData, path) => {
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
                    mergedItem[key] = recursiveMerge(langItem[key], baseItem[key], `${path}.${key}`);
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

    if (isObject(baseData)) {
        return console.log(baseData);

    }

};


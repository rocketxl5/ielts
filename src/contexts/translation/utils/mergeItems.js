import { recursiveMerge } from './recursiveMerge';

export const mergeItems = (langArrayOrObject, dataArray, path) => {
    return dataArray.map(item => {
        const langItem = Array.isArray(langArrayOrObject)
            ? langArrayOrObject.find(langObj => langObj.type === item.type) || {}
            : langArrayOrObject[item.type] || {};

        const mergedItem = {
            ...item,
            ...langItem,
        };

        // Auto-detect keys in `item` whose values are arrays of objects
        Object.keys(item).forEach(key => {
            if (
                Array.isArray(item[key]) &&
                item[key].every(child => typeof child === 'object' && child !== null)
            ) {
                mergedItem[key] = recursiveMerge(langItem[key], item[key], `${path}.${key}`);
        }
        });

        return mergedItem;
    });
};


import { recursiveMerge } from './recursiveMerge';

export const mergeItems = (langArrayOrObject, dataArray, path, hasSubmenu = false) => {
    return dataArray.map(item => {
        const langItem = Array.isArray(langArrayOrObject)
            ? langArrayOrObject.find(langObj => langObj.type === item.type) || {}
            : langArrayOrObject[item.type] || {};

        const mergedItem = {
            ...item,
            ...langItem
        };

        if (hasSubmenu && item.submenu) {
            mergedItem.submenu = recursiveMerge(langItem.submenu, item.submenu, `${path}.submenu`);
        }

        return mergedItem;
    });
}

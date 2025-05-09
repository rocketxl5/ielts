export const recursiveMerge = (langObj, dataArray) => {
    return dataArray.map(item => {
        const langItem = langObj[item.type] || {};
        const mergedItem = { ...item, ...langItem };

        if (item.submenu && langItem.submenu) {
            mergedItem.submenu = recursiveMerge(langItem.submenu, item.submenu);
        }

        return mergedItem;
    });
};

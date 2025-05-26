export const recursiveMerge = (langObj, dataArray) => {
    if (!Array.isArray(dataArray)) return [];

    return dataArray.map(item => {
      const langItem = langObj?.[item.type] || {};
      const mergedItem = { ...item, ...langItem };

      for (const key in item) {
        const dataVal = item[key];
        const langVal = langItem[key];

        if (Array.isArray(dataVal) && langVal && typeof langVal === 'object' && !Array.isArray(langVal)) {
            mergedItem[key] = recursiveMerge(langVal, dataVal);
        } else if (dataVal && typeof dataVal === 'object' && !Array.isArray(dataVal)) {
            mergedItem[key] = { ...dataVal, ...langVal };
        }
    }

      return mergedItem;
  });
};

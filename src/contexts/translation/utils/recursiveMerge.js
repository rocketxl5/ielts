export const recursiveMerge = (langObj, dataArray) => {
    return dataArray.map(item => {
        const langItem = langObj[item.type] || {};
        const mergedItem = { ...item, ...langItem };

      // Recursively merge any shared property that is an array in `item`
      for (const key in item) {
          if (Array.isArray(item[key]) && key in langItem) {
              mergedItem[key] = recursiveMerge(langItem[key], item[key]);
          }
      }

      return mergedItem;
  });
};

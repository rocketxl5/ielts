/**
 * Merge two arrays positionally (by index).
 * 
 * This is used when both data and language are arrays in the same order.
 * Each item in langArray is merged with the item at the same index in dataArray.
 * 
 * @param {Array} dataArray - The data array.
 * @param {Array} langArray - The language array.
 * @returns {Array} - The merged array.
 */
export const mergeArrayWithArray = (dataArray, langArray) => {
  if (!Array.isArray(dataArray) || !Array.isArray(langArray)) {
    console.warn('mergeArrayWithArray received invalid inputs');
    return dataArray;
  }

  return dataArray.map((item, index) => {
    const langEntry = langArray[index];

    if (!langEntry) {
      return item;
    }

    return mergeTranslations(langEntry, item);
  });
};

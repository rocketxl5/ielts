/**
 * Converts a language object (e.g., nested translations) into an array
 * aligned with a reference array (usually app data).
 *
 * @param {Object} langObject - The language object, e.g., { key1: {...}, key2: {...} }
 * @param {Array} refArray - The reference array, e.g., [{ type: 'key1' }, { type: 'key2' }]
 * @returns {Array} - An array where each item matches refArray order and merges langObject[key].
 */
export const mapObjectToArray = (sourceObject, referenceArray, matchKey = 'type') => {
    if (typeof sourceObject !== 'object' || sourceObject === null || !Array.isArray(referenceArray)) {
      console.warn('Invalid inputs to mapObjectToArray', { sourceObject, referenceArray });
      return [];
    }

    return referenceArray.map(refItem => ({
      ...sourceObject[refItem[matchKey]],
      [matchKey]: refItem[matchKey]
    }));
};

  
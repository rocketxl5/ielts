/**
 * Converts an array of objects into an object keyed by a specified property.
 * @param {Array} array - The array to convert.
 * @param {string} keyProp - The property to use as the key.
 * @returns {Object} - An object where each key is the value of keyProp, and the value is the item.
 */
export const arrayToKeyedObject = (array, keyProp = 'type') => {
    const result = {};
    array.forEach(item => {
        if (item && item[keyProp] !== undefined) {
            result[item[keyProp]] = item;
        }
    });
    return result;
};

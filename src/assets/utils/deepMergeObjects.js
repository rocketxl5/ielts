/**
 * Recursively deep merges two plain objects (not arrays).
 * Values in `source` override values in `target`.
 *
 * @param {Object} target - The original/base object.
 * @param {Object} source - The object with override values.
 * @returns {Object} - A new merged object.
 */
export const deepMergeObjects = (target = {}, source = {}) => {
// Start by copying all properties from the target
    const output = { ...target };

    // Iterate over all keys in the source object
    for (const key in source) {
        // Make sure the key actually belongs to the source object
        if (!Object.prototype.hasOwnProperty.call(source, key)) continue;

        const sourceVal = source[key];
        const targetVal = target[key];

        // If both values are plain (non-null, non-array) objects, merge them recursively
        if (
            typeof sourceVal === 'object' && sourceVal !== null &&
            typeof targetVal === 'object' && targetVal !== null &&
            !Array.isArray(sourceVal) && !Array.isArray(targetVal)
        ) {
            output[key] = deepMergeObjects(targetVal, sourceVal);
        } else {
            // Otherwise, the source value replaces the target value
            output[key] = sourceVal;
        }
    }

    return output;
};

/**
 * Retrieves a value from a nested object using a dot-separated path.
 * Supports arrays by searching for the first object in the array that contains the key.
 *
 * @param {Object} obj - The object to extract the value from.
 * @param {string} path - Dot notation path string, e.g., 'cards.courses'.
 * @returns {*} - The value found at the specified path, or undefined if not found.
 */
export const getValueByPath = (obj, path) => {
    const keys = path.split('.'); // Split the path into individual keys

    return keys.reduce((current, key) => {
        // If the current value is an array, search for the first object that contains the key
        if (Array.isArray(current)) {
            const found = current.find(
                item => item && typeof item === 'object' && Object.prototype.hasOwnProperty.call(item, key)
            );
            // Return the value from the found object, or undefined if not found
            return found ? found[key] : undefined;
        }

        // If the current value is an object, access the next key
        return current && typeof current === 'object' ? current[key] : undefined;
    }, obj); // Start from the root object
};

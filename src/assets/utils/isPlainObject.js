/**
 * Checks if a value is a plain object (i.e., not null, not an array, and of type 'object').
 * 
 * @param {*} value - The value to test.
 * @returns {boolean} - True if the value is a plain object, false otherwise.
 */
export const isPlainObject = (value) => {
  return (
    value !== null &&            // not null
    typeof value === 'object' && // must be of type 'object'
    !Array.isArray(value)        // but not an array
  );
};

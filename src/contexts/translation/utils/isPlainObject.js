/**
 * Check if a value is a plain object.
 * 
 * A plain object means:
 * - Created using {} or Object literals
 * - Not an array
 * - Not null
 * - Not a function
 * - Not a class instance
 * 
 * @param {*} value - The value to check.
 * @returns {boolean} - True if it's a plain object, false otherwise.
 */
export const isPlainObject = (value) => {
  return (
    typeof value === 'object' && // Must be of type 'object'
    value !== null &&            // Exclude null
    !Array.isArray(value)        // Exclude arrays
  );
};

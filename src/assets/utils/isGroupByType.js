/**
 * Checks if an array should be grouped by the 'type' key.
 * This function will return true if every item in the array has a 'type' key.
 * 
 * @param {Array} array - The array of objects to check.
 * @returns {boolean} - Returns true if every item in the array has a 'type' key, otherwise false.
 */
export const isGroupByType = (array) => {
    // Check if every item in the array has a 'type' property.
    return array.every(item => 
      item &&                            // Check if the item is truthy (not null or undefined).
      typeof item === 'object' &&        // Ensure the item is an object.
      'type' in item                     // Check if the 'type' key exists in the object.
    );
  };
  
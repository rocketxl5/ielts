import { deepMergeObjects } from './deepMergeObjects';

/**
 * Merges two objects, with optional deep merge behavior.
 * Values in `sourceObject` override those in `targetObject`.
 *
 * @param {Object} sourceObject - Object with override values.
 * @param {Object} targetObject - Original/base object.
 * @param {Object} options - Configuration options.
 * @param {boolean} options.deepMerge - Whether to perform a deep merge (default: false).
 * @returns {Object} - Merged result.
 */
export const mergeObjects = (sourceObject, targetObject, options = {}) => {
  // Validate inputs are non-null objects
  if (
    typeof sourceObject !== 'object' || sourceObject === null ||
    typeof targetObject !== 'object' || targetObject === null
  ) {
    console.warn('Invalid inputs to mergeObjects', { sourceObject, targetObject });
    return targetObject || {};
    }

  // Extract the deepMerge option (default is false)
    const { deepMerge = false } = options;

    if (deepMerge) {
      // Perform a deep recursive merge if requested
      return deepMergeObjects(targetObject, sourceObject);
    }

  // Perform a shallow merge (source keys override target keys)
    return {
      ...targetObject,
      ...sourceObject
    };
};

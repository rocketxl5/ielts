import { deepMergeObjects } from './deepMergeObjects';

export const mergeObjects = (sourceObject, targetObject, options = {}) => {
    if (typeof sourceObject !== 'object' || sourceObject === null ||
        typeof targetObject !== 'object' || targetObject === null) {
      console.warn('Invalid inputs to mergeObjects', { sourceObject, targetObject });
      return targetObject || {};
    }

    const { deepMerge = false } = options;

    if (deepMerge) {
      return deepMergeObjects(targetObject, sourceObject);
    }

    return {
      ...targetObject,
      ...sourceObject
    };
};

  
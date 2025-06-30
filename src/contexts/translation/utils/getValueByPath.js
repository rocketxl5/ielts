export const getValueByPath = (obj, path) => {
  if (!obj || typeof path !== 'string') return undefined;

  const keys = path.split('.');

  return keys.reduce((current, key) => {
    if (!current) return undefined;

    if (Array.isArray(current)) {
      // Support numeric index
      const index = Number(key);
      if (!Number.isNaN(index)) {
        return current[index];
      }

      // Or support type-based lookup
      return current.find(
        item => item && typeof item === 'object' && item.type === key
      ) || undefined;
    }

    if (typeof current === 'object') {
      return current[key];
    }

    return undefined;
  }, obj);
};

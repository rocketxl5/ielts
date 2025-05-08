//  unit test for translation utility functions

/**
 * Merge language array and app data array by type, including submenu merging.
 */
export const mergeArrayTranslations = (langArray, dataArray, arrayType) => {
    if (!Array.isArray(langArray)) {
      console.warn('mergeArrayTranslations: langArray is not an array, attempting conversion...');
      langArray = convertObjectToArray(langArray, dataArray);
    }
  
    if (!Array.isArray(dataArray)) {
      console.warn(`mergeArrayTranslations: dataArray is not an array, returning fallback.`);
      return dataArray || [];
    }
  
    switch (arrayType) {
      case 'nav.menu.public':
      case 'nav.menu.auth':
        return langArray.map(item1 => {
          const item2 = dataArray.find(item => item.type === item1.type) || {};
  
          return {
            ...item1,
            ...item2,
            submenu: handleSubmenu(item1.submenu, item2.submenu)
          };
        });
  
      default:
        console.warn(`mergeArrayTranslations: No specific logic for arrayType '${arrayType}', returning dataArray.`);
        return dataArray;
    }
  };
  
  /**
   * Convert language object to array using reference data array.
   */
  export const convertObjectToArray = (langObject, refArray) => {
    if (typeof langObject !== 'object' || langObject === null || !Array.isArray(refArray)) {
      console.warn('convertObjectToArray: Invalid inputs', { langObject, refArray });
      return [];
    }
  
    return refArray.map(refItem => ({
      ...langObject[refItem.type],
      type: refItem.type
    }));
  };
  
  /**
   * Merge submenu, handling langSubmenu as object or array.
   */
  export const handleSubmenu = (langSubmenu, dataSubmenu) => {
    if (langSubmenu && typeof langSubmenu === 'object' && !Array.isArray(langSubmenu)) {
      langSubmenu = Object.keys(langSubmenu).map(key => ({
        ...langSubmenu[key],
        type: key
      }));
    }
  
    if (Array.isArray(langSubmenu)) {
      return langSubmenu.map((subItem, i) => ({
        ...subItem,
        ...dataSubmenu?.[i]
      }));
    }
  
    return dataSubmenu;
  };
  
  /**
   * Optional: simple logger for translation warnings.
   */
  export const logTranslationWarning = (path) => {
    console.warn(`Translation or data missing for path: ${path}`);
  };
  
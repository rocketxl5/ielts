export const handleSubmenu = (langSubmenu, dataSubmenu) => {
    // If langSubmenu is an object, convert it to an array
    if (langSubmenu && typeof langSubmenu === 'object' && !Array.isArray(langSubmenu)) {
    //   console.warn('Converting langSubmenu from object to array');
      langSubmenu = Object.keys(langSubmenu).map(key => ({
        ...langSubmenu[key],
        type: key
      }));
    }
  
    // Now both langSubmenu and dataSubmenu should be arrays
    return langSubmenu?.map((subItem, i) => ({
      ...subItem,
      ...dataSubmenu?.[i]
    })) || dataSubmenu; // Fallback to dataSubmenu if langSubmenu is missing or invalid
  };
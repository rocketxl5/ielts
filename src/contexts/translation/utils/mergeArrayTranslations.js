import { mapObjectToArray } from '@/assets/utils';
import { handleSubmenu } from '@/contexts/translation/utils';

export const mergeArrayTranslations = (lang, data, arrayType) => {
    console.log(lang);
    
    // Convert langArray (if object) to array
    if (!Array.isArray(lang)) {
        // console.warn('lang is not an array, attempting conversion...');
        lang = mapObjectToArray(lang, data);  // Convert langObject to array
    }
    // Check if data is array
    if (!Array.isArray(data)) {
        // console.warn(`Expected array for data but got: ${typeof data}`);
        return lang || [];  // Return langArray or empty array if data isn't valid
    }

    switch (arrayType) {
        case 'nav.menu.public':
        case 'nav.menu.auth':
          return lang.map(item1 => {
            const item2 = data.find(item => item.type === item1.type) || {};
    
            // Handle submenu if it's an object in langArray but should be an array
            const mergedItem = {
              ...item1,
              ...item2,
              submenu: handleSubmenu(item1.submenu, item2.submenu) // Use your existing function to handle submenu
            };
    
            return mergedItem;
          });

        default:
            console.warn(`No specific merge logic for arrayType: ${arrayType}, returning app data array.`);
            return data;  // fallback: just return appData array if no custom logic
    }
};

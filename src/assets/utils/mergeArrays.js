export const mergeArrays = (array1, array2) => {
    return array1.map(item1 => {
        // Find the corresponding item in array2
        const item2 = array2.find(item => item.type === item1.type);
        
        // If a corresponding item in array2 is found, merge them
        if (item2) {
            const mergedItem = { ...item1, text: item2.text };
            
            // Merge submenu items if available
            if (item1.submenu && item2.submenu) {
                mergedItem.submenu = item1.submenu.map((subItem1, index) => {
                    const subItem2 = item2.submenu[index];
                    return { ...subItem1, text: subItem2.text };
                });
            }
            
            return mergedItem;
        }
        
        // Return item from array1 if no match found in array2
        return item1;
    });
}
export const mergeArrays = (array1, array2, arrayType) => {
    console.log(array1, array2, arrayType);

    switch (arrayType) {
        case 'publicNav':
            return array1.map(item1 => {
                const item2 = array2.find(item => item.type === item1.type) || {};

                return {
                    ...item1,
                    ...item2,
                    submenu: item1.submenu?.map((sub, i) => ({
                        ...sub,
                        ...item2.submenu?.[i]
                    })) || item2.submenu
                };
            });
        case 'footer':
            return array1.map(item1 => {
                const item2 = array2.find(item => item.type === item1.type) || {};

                // Merge `links` by index
                const mergedLinks = item1.links?.map((link, i) => ({
                    ...link,
                    ...(item2.links?.[i] || {})
                })) || item2.links;

                // Merge `icons` by index
                const mergedIcons = item1.icons?.map((icon, i) => ({
                    ...icon,
                    ...(item2.icons?.[i] || {})
                })) || item2.icons;

                return {
                    ...item1,
                    ...item2,
                    ...(mergedLinks && { links: mergedLinks }),
                    ...(mergedIcons && { icons: mergedIcons })
                };
            });
        case 'slides':
        case 'courses':
            return array1.map((item, i) => ({
                ...item,
                ...array2[i]
            }));
        default:
            break;
    }
}
export const mergeArrays = (array1, array2, arrayType) => {
    // Fallback in case array2 is not an array
    if (!Array.isArray(array1) || !Array.isArray(array2)) {
        console.warn(`Expected arrays but got`, { array1, array2 });
        return array1 || [];
    }

    switch (arrayType) {
        case 'publicMenu':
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

                const mergedLinks = item1.links?.map((link, i) => ({
                    ...link,
                    ...(item2.links?.[i] || {})
                })) || item2.links;

                return {
                    ...item1,
                    ...item2,
                    ...(mergedLinks && { links: mergedLinks }),
                };
            });
        case 'icons':
            return array1.map(item1 => {
                // Find the corresponding item from the second array based on the 'type'
                const item2 = array2.find(item => item.type === item1.type) || {};
                // Merge the two items by spreading their properties
                return {
                    ...item1,
                    ...item2 // This will add properties from item2 (e.g., 'text')
                };
            });
        case 'hero':
            return array1.map((item, i) => {
                const dataItem = array2[i] || {};

                return {
                    // Merge all top-level fields from data
                    ...dataItem,

                    // Deep merge the card object
                    card: {
                        ...dataItem.card,
                        ...item.card,
                    },

                    // Deep merge the link object
                    link: {
                        ...dataItem.link,
                        ...item.link,
                    }
                };
            });

        case 'cards':
            return array1.map((item, index) => ({
                ...item,
                ...array2[index],
                body: {
                    ...item.body,
                    ...array2[index]?.body,
                },
                footer: {
                    ...item.footer,
                    ...array2[index]?.footer,
                    link: {
                        ...item.footer?.link,
                        ...array2[index]?.footer?.link,
                        text: array2[index]?.footer?.link?.text || item.footer?.link?.text,
                        url: array2[index]?.footer?.link?.url || item.footer?.link?.url,
                    },
                    cta: {
                        ...item.footer?.cta,
                        ...array2[index]?.footer?.cta,
                    },
                },
            }));
        default:
            return 'Cant find what you are looking for'
    }
};

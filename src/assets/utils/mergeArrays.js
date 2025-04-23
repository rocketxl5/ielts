export const mergeArrays = (array1, array2, arrayType) => {
    // Fallback in case array2 is not an array
    if (!Array.isArray(array1) || !Array.isArray(array2)) {
        console.warn(`Expected arrays but got`, { array1, array2 });
        return array1 || [];
    }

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

                const mergedLinks = item1.links?.map((link, i) => ({
                    ...link,
                    ...(item2.links?.[i] || {})
                })) || item2.links;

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

        case 'hero':
            return array1.map((item, i) => ({
                ...item,
                ...array2[i]
            }));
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

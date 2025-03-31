export const mergeArrays = (array1, array2, arrayType) => {
    switch (arrayType) {
        case 'publicNav':
            return array1.map(item1 => {
                const item2 = array2.find(item => item.type === item1.type) || {};

                return {
                    ...item1,
                    ...item2,
                    submenu: item1.submenu?.map((sub, index) => ({
                        ...sub,
                        ...item2.submenu?.[index]
                    })) || item2.submenu
                };
            });
        case 'slides':
            return array1.map((item, index) => ({
                ...item,
                ...array2[index]
            }));
        default:
            break;
    }
}
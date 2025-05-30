export const getValueByPath = (obj, path) => {
    const keys = path.split('.');
    // console.log(obj);

    return keys.reduce((current, key) => {
        // console.log('Current:', current, 'Key:', key);

        if (!current) return undefined;

        if (Array.isArray(current)) {
            const found = current.find(
                item => item && typeof item === 'object' && item.type === key
            );
            // console.log('Found in array:', found);
            return found || undefined;
        }

        if (typeof current === 'object') {
            return current[key];
        }

        return undefined;
    }, obj);
};

export const getValueByPath = (obj, path) => {
    const keys = path.split('.');
    // console.log(path);

    return keys.reduce((current, key) => {
        // console.log(path, current);

        if (!current) return undefined;

        if (Array.isArray(current)) {
            // Allow array lookup only when path key matches a `type` value
            const found = current.find(
                item => item && typeof item === 'object' && item.type === key
            );
            return found || undefined;
        }

        if (typeof current === 'object') {
            return current[key];
        }

        return undefined;
    }, obj);
};

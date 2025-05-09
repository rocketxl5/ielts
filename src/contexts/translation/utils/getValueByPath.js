export const getValueByPath = (obj, path) => {
    const keys = path.split('.');

    return keys.reduce((current, key) => {
        // console.log(current);

        if (Array.isArray(current)) {
            // Check if key matches a `type` inside the array
            const found = current.find(
                item => item && typeof item === 'object' && item.type === key
            );
            return found || undefined;
        }

        // If the current value is an object, access the next key
        return current && typeof current === 'object' ? current[key] : undefined;
    }, obj);
};

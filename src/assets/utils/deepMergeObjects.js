export const deepMergeObjects = (target, source) => {
    const output = { ...target };
    for (const key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
            if (typeof source[key] === 'object' && source[key] !== null &&
                typeof target[key] === 'object' && target[key] !== null) {
                output[key] = deepMergeObjects(target[key], source[key]);
            } else {
                output[key] = source[key];
            }
        }
    }
    return output;
};

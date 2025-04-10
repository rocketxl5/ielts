export const getByDotNotation = (obj, path) => {
    return path.split('.').reduce((acc, key) => acc?.[key], obj) || path;
}
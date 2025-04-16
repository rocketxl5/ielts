export const getLastKey = (path) => {
    return path.split('.').pop() || path;
}
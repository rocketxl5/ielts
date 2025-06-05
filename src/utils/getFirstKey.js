export const getFirstKey = (path) => {
    return path.split('.').shift() || path;
}
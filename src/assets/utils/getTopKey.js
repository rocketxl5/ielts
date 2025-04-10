export const getTopKey = (path) => {
    return path.split('.').pop() || path;
}
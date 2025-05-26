export const capitalize = (str) =>
  typeof str === 'string' && str.length
    ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
    : ''
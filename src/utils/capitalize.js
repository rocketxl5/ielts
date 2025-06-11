export const capitalize = (str) =>
  // Check if the input is a non-empty string after trimming
  typeof str === 'string' && str.trim().length
    // Trim whitespace, convert to lowercase, then capitalize the first letter
    ? str.trim().toLowerCase().replace(/^\w/, (c) => c.toUpperCase())
    // Return empty string if input is invalid
    : '';

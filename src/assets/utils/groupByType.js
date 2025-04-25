/**
 * Takes an array of objects with a 'type' property and returns an object
 * where each key is the type and the value is the rest of the item's data.
 *
 * Example:
 * [
 *   { type: 'signin', text: 'Sign In', url: '/signin' },
 *   { type: 'cart', text: 'Cart', url: '/cart' }
 * ]
 * becomes:
 * {
 *   signin: { text: 'Sign In', url: '/signin' },
 *   cart: { text: 'Cart', url: '/cart' }
 * }
 */
export const groupByType = (array) =>
    array.reduce((acc, item) => {
      const { type, ...rest } = item; // Destructure 'type' from the item
      acc[type] = rest; // Set the type as the key and the rest as the value
      return acc; // Return the accumulator
    }, {}); // Initialize with an empty object
  
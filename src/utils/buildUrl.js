export const buildUrl = (template, params) => {
  return template.replace(/{{(.*?)}}/g, (_, key) => {
    const value = params[key.trim()];
    if (value === undefined) {
      console.warn(`Missing param: ${key}`);
      return '';
    }
    return String(value);
  });
};
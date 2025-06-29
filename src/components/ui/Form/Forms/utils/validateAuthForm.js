import { capitalize } from '@utils';

export function validateAuthForm(values, fields) {
  const errors = {};

  for (const field of fields) {
    const {
      name,
      isRequired = false,
      pattern,
      matchesField,
      requiredMsg,
      invalidMsg,
      matchMsg
    } = field;

    const value = (values[name] || '').trim();

    // Required validation
    if (isRequired && !value) {
      console.log(name);
      errors[name] = requiredMsg || `${capitalize(name)} is required`;
      continue;
    }

    // Pattern validation
    if (pattern && value) {
      const regex = new RegExp(pattern);
      if (!regex.test(value)) {
        errors[name] = invalidMsg || `Invalid ${capitalize(name)}`;
        continue;
      }
    }

    // Match another field (e.g., confirm password)
    if (matchesField) {
      const matchValue = values[matchesField] || '';
      if (value !== matchValue) {
        errors[name] = matchMsg || `${capitalize(name)} does not match`;
      }
    }
  }

  return errors;
}


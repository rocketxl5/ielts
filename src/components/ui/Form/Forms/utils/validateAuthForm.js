import { capitalize } from '@utils';

export function validateAuthForm(values, schema) {
  const errors = {};

  for (const field in schema) {
    const rules = schema[field];
    const value = values[field]?.trim() || '';

    // Required check
    if (rules.required && !value) {
      errors[field] = `${capitalize(field.replace('_', ' '))} is required.`;
      continue; // skip other checks if required fails
    }

    // Pattern check
    if (rules.pattern && value && !rules.pattern.test(value)) {
      errors[field] = rules.patternMessage || `Invalid ${capitalize(field)}`;
      continue;
    }

    // Match another field check (like confirm_password)
    if (rules.matchesField) {
      const matchValue = values[rules.matchesField] || '';
      if (value !== matchValue) {
        errors[field] = rules.matchMessage || `${capitalize(field)} does not match.`;
      }
    }
  }

  return errors;
}

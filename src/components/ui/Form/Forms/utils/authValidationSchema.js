export const authValidationSchema = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: "Invalid email address",
  },
  first_name: {
    required: true,
    pattern: /^[a-zA-Z]{2,}$/,
    patternMessage: "First name must be at least 2 letters",
  },
  last_name: {
    required: true,
    pattern: /^[a-zA-Z]{2,}$/,
    patternMessage: "Last name must be at least 2 letters",
  },
  password: {
    required: true,
    pattern: /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
    patternMessage:
      "Password must be at least 8 characters with 1 uppercase and 1 special character: !?_@#$%&*",
  },
  confirm_password: {
    required: true,
    matchesField: "password", // custom rule to match password
    matchMessage: "Passwords do not match",
  },
  code: {
    required: true,
    pattern: /^\d{6}$/,
    matchMessage: 'Something wrong'
  }
};

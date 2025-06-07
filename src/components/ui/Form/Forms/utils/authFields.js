export const FIELD_SETS = {
  signin: [
    { name: 'email', label: 'Email', isRequired: true, type: 'email' },
    { name: 'password', label: 'Password', isRequired: true, type: 'password' }
  ],
  signup: [
    { name: 'first_name', label: 'First Name', isRequired: true },
    { name: 'last_name', label: 'Last Name', isRequired: true },
    { name: 'email', label: 'Email', isRequired: true, type: 'email' },
    { name: 'password', label: 'Password', isRequired: true, type: 'password' },
    { name: 'confirm_password', label: 'Confirm Password', isRequired: true, type: 'password' }
  ]
};
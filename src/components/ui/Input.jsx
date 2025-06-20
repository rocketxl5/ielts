export const Input = ({
  inputType = 'text',
  value,
  onChange,
  placeholder = '',
  name,
  id,
  required = false,
  disabled = false,
  className = '',
  autoComplete,
  maxLength = '',
  error = false,
  ...props
}) => {
  const inputId = id || name;

  return (
    <input
      id={inputId}
      name={name}
      type={inputType}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      autoComplete={autoComplete}
      maxLength={maxLength}
      className={`w-full px-4 py-2 border ${!error ? 'border-gray-300' : 'border-red-600'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
      {...props}
    />
  );
};

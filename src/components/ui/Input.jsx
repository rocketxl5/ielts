import { useState } from 'react';
import { Button } from '@components';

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
  isShowPassword = false,
  ...props
}) => {
  const inputId = id || name;

  const [show, setShow] = useState(false);

  const resolvedType = isShowPassword
    ? show
      ? 'text'
      : 'password'
    : inputType;

  return (
    <div className="relative">
      <input
        id={inputId}
        name={name}
        type={resolvedType}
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
      {isShowPassword && (
        <Button.Icon
          name="toggle-password"
          type={show ? 'show' : 'hide'}
          ariaLabel={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow(!show)}
          className="absolute right-0 px-3 top-0 bottom-0 h-full text-gray-300 text-2xl"
          value={{ size: 18, className: 'mid-icon__small' }}
        />
      )}
    </div>
  );
};

import { forwardRef } from 'react';

export const Button = forwardRef(
  (
    {
      children,
      className = '',
      name = '',
      type = 'button',
      handleClick = () => {},
      disabled = false,
      ...ariaProps
    },
    ref
  ) => {
    return (
      <button
        className={`${className}`.trim()}
        name={name}
        type={type}
        disabled={disabled}
        onClick={handleClick}
        ref={ref}
        {...ariaProps} // Only includes ARIA attributes if passed
      >
        {children}
      </button>
    );
  }
);

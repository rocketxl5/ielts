import { forwardRef } from 'react';
import { variants } from './variants';

export const Button = forwardRef(
  (
    {
      children,
      className = '',
      variant = '',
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
        className={`${variant && variants[variant]} ${className}`.trim()}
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

import { forwardRef } from 'react';
import styles from './Button.module.css';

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
    console.log(variant);

    return (
      <button
        className={`${styles[variant] || ''} ${className}`.trim()}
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

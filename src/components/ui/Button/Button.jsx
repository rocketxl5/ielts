import { Link } from 'react-router-dom';
import { forwardRef } from 'react';
import { getButtonClasses } from './utils/buttonConfig';

export const Button = forwardRef(
  (
    {
      children,
      variant = 'bare', // 'primary' | 'secondary' | 'link' | 'ghost' | 'bare'
      size = 'md', // 'sm' | 'md' | 'lg'
      wide = false,
      to,
      onClick,
      className = '',
      ...props
    },
    ref
  ) => {
    const classes = getButtonClasses({ variant, size, wide, className });

    if (to) {
      return (
        <Link ref={ref} to={to} className={classes} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} onClick={onClick} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

// Button.displayName = 'Button';

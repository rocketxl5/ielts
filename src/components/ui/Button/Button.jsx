import { Link } from 'react-router-dom';
import { forwardRef } from 'react';
import { getBtnClasses } from './utils/btnConfig';

export const Button = forwardRef(
  (
    {
      children,
      variant = 'bare',
      flex = false,
      wide = false,
      onClick,
      className = '',
      type = '',
      size = '',
      ...props
    },
    ref
  ) => {
    variant === 'arrow' && console.log(getBtnClasses({ variant }));

    const classes = getBtnClasses({ flex, variant, size, wide, className });

    if (type === 'link') {
      const { titleKey, titleStyle, ...rest } = props;

      return (
        <Link
          {...rest}
          className={classes}
          state={{ titleKey: titleKey, titleStyle: titleStyle }}
          ref={ref}
        >
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        onClick={onClick}
        className={classes}
        {...props}
      >
        {children}
      </button>
    );
  }
);

// Button.displayName = 'Button';

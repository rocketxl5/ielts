import { Link } from 'react-router-dom';
import { forwardRef } from 'react';
import { getBtnClasses } from './utils/btnConfig';

export const Button = forwardRef(
  (
    {
      children,
      variant = 'bare', // 'primary' | 'secondary' | 'link' | 'ghost' | 'bare'
      size = 'md', // 'sm' | 'md' | 'lg'
      flex = false,
      wide = false,
      onClick,
      className = '',
      type = '',
      ...props
    },
    ref
  ) => {
    variant === 'arrow' && console.log(getBtnClasses({ variant }));

    const classes = getBtnClasses({ flex, variant, size, wide, className });

    if (type === 'link') {
      // console.log(props);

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
      <button ref={ref} onClick={onClick} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

// Button.displayName = 'Button';

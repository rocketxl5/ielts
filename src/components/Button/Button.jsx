import { forwardRef } from 'react';
import styles from './Button.module.css';

// const btn = {
//   default: 'btn-default',
//   primary: 'btn-primary',
//   secondary: 'btn-secondary',
//   // Add your other button styles here
//   icon: 'flex items-center justify-center w-full h-full bg-transparent',
//   translation:
//     'text-sm font-semibold border-[2px] borde-slate-100 rounded-sm py-[6px] min-w-[30px] text-center text-slate-100 leading-none',
//   hamburger:
//     'hamburger flex items-center justify-center w-full h-full bg-transparent',
// };

export const Button = forwardRef(({ children, ...props }, ref) => {
  const {
    className = '', // default to empty string
    variant = '', // default to empty string
    type = 'button',
    name = '',
    ariaControls = 'false',
    ariaExpanded = 'false',
    ariaLabel = '', // fallback to empty string
    handleClick = () => {}, // default to no-op function
    disabled = false,
  } = props;

  return (
    <button
      className={`${styles[variant]} ${className}`} // fallback to default btn style
      type={type}
      name={name}
      aria-controls={ariaControls || undefined}
      aria-expanded={ariaExpanded || undefined}
      aria-label={ariaLabel || undefined} // handle undefined properly
      disabled={disabled}
      onClick={handleClick}
      ref={ref}
    >
      {children || name}
    </button>
  );
});

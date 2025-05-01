const bulletStyles = {
    default: {
      size: 'text-2xl',
      color: 'text-transparent',
    },
    accent: {
      size: 'text-xl',
      color: 'text-rose-600',
    },
    subtle: {
      size: 'text-lg',
      color: 'text-slate-400',
    },
    large: {
      size: 'text-3xl',
      color: 'text-emerald-500',
    },
    active: {
      size: 'text-2xl',
      color: 'text-orange-500', // Active color
    },
  };
  
  export const Bullet = ({ type = 'default'}) => {
    const { size, color } = bulletStyles[type] || bulletStyles.default;
  
    return (
      <span
        className={`w-12 h-12 flex items-center justify-center ${size} ${color} transition-colors duration-200 delay-75 ease-in-out`}
      >
        &bull;
      </span>
    );
  };
  
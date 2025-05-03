export const Bullet = ({ type }) => {
  const styles = {
    default: {
      size: 'text-2xl',
      color: 'text-transparent',
    },
    active: {
      size: 'text-2xl',
      color: 'text-orange-500',
    },
  };

  const { size, color } = styles[type] || styles.default;

  return (
    <span
      className={`${size} ${color} transition-all duration-200 delay-75 ease-in-out`}
    >
      &bull;
    </span>
  );
};

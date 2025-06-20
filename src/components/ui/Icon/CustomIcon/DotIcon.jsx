export const DotIcon = ({ value = {} }) => {
  const { className = '', style = {} } = value;
  return (
    <svg
      className={className}
      style={style}
      fill="currentColor"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      <circle cx="8" cy="8" r="5.5" />
    </svg>
  );
};

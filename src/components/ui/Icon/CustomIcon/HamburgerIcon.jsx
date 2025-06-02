export const HamburgerIcon = ({ value = {} }) => {
  const { className, style } = value;
  return (
    <svg
      className={className}
      style={style}
      fill="currentColor"
      viewBox="0 0 100 100"
    >
      <rect
        className="line top"
        width="90"
        height="12"
        x="5"
        y="15"
        rx="5"
      ></rect>
      <rect
        className="line middle"
        width="90"
        height="12"
        x="5"
        y="45"
        rx="5"
      ></rect>
      <rect
        className="line bottom"
        width="90"
        height="12"
        x="5"
        y="75"
        rx="5"
      ></rect>
    </svg>
  );
};

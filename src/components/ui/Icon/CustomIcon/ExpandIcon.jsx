export const ExpandIcon = ({value = {}}) => {
  const {className, style} = value
  return (
    <svg
      className={className}
      style={style}
      fill="currentColor"
      viewBox="0 0 100 100"
    >
      <rect
        className="line left"
        width="50"
        height="12"
        x="30"
        y="60"
        rx="5"
      ></rect>
      <rect
        className="line right"
        width="50"
        height="12"
        x="20"
        y="60"
        rx="5"
      ></rect>
    </svg>
  );
};

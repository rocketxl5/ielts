export const ListItem = ({ children, index, style, submenu = null }) => {
  return (
    <li key={index} className={style}>
      {children}
      {submenu}
    </li>
  );
};
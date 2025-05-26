import styles from './ListIem.module.css'

export const ListItem = ({
  children,
  variant,
  handleMouseEnter = () => {},
  handleMouseLeave = () => {},
}) => {
  return (
    <li
      className={styles[variant]}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </li>
  );
};
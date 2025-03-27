import styles from './ListIem.module.css'
export const ListItem = ({ children, variant }) => {
  return (
    <li className={styles[variant]}>
      {children}
      {/* {submenu} */}
    </li>
  );
};
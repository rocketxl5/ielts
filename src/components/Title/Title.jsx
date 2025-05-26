import styles from './Title.module.css';

export const Title = ({ children, variant }) => {
  return  <h2 className={styles[variant]}>{children}</h2>
};

import { NavLink } from 'react-router-dom';
import { ListItem } from '../../../components/listItem/ListItem';
import styles from './Menu.module.css';

export const Submenu = ({ index, isOpen = false, options, variant }) => {
  return (
    <ul
      id={`submenu-${index}`}
      className={`${styles[variant]} ${isOpen ? styles.open : ''}`}
      role="menu"
    >
      {options.map((option, i) => {
        return (
          <ListItem key={i} variant={variant}>
            <NavLink
              className={styles.subLink}
              to={option.url}
              state={{ title: option.text }}
            >
              <div className="leading-[3rem] text-lg h-full flex items-center gap-4">
                {option.text}
              </div>
            </NavLink>
          </ListItem>
        );
      })}
    </ul>
  );
};

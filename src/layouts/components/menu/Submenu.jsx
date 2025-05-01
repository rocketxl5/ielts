import { NavLink, useLocation } from 'react-router-dom';
import { Bullet } from '../../../components/Bullet';
import { ListItem } from '../../../components/listItem/ListItem';
import styles from './Menu.module.css';

export const Submenu = ({ index, isOpen = false, options, variant }) => {
  const location = useLocation();
  return (
    <ul
      id={`submenu-${index}`}
      className={`${styles[variant]} ${isOpen ? styles.open : ''}`}
      role="menu"
    >
      {options.map((option, i) => {
        const isActive = location.pathname === option.url;
        console.log(location.pathname === option.url && option.url);

        return (
          <ListItem key={i} variant={variant}>
            <Bullet type={isActive && 'active'} />
            <NavLink
              className={styles.subLink}
              to={option.url}
              state={{ title: option.text }}
            >
              <span className="leading-[3rem] font-semibold text-lg h-full flex items-center gap-4">
                {option.text}
              </span>
            </NavLink>
          </ListItem>
        );
      })}
    </ul>
  );
};

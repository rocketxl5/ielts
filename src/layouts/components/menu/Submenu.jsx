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
        const text = option.text;
        console.log(location.pathname === option.url && option.url);

        return (
          <ListItem key={i} variant={variant}>
            <NavLink
              className={styles.subLink}
              to={option.url}
              state={{ title: text }}
            >
              <span className="flex items-center gap-2 w-full h-full leading-none px-4">
                <Bullet type={isActive && 'active'} />
                <span className="font-semibold text-xl">{text}</span>
              </span>
            </NavLink>
          </ListItem>
        );
      })}
    </ul>
  );
};

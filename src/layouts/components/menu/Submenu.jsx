import { NavLink, useLocation } from 'react-router-dom';
import { Bullet, ListItem } from '@components';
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
        const { label, titleKey, titleStyle, url } = option;
        const isActive = location.pathname === url;
        return (
          <ListItem key={i} variant={variant}>
            <NavLink
              className={styles.subLink}
              to={url}
              state={{ titleKey: titleKey, titleStyle: titleStyle }}
            >
              <span className="flex items-center gap-2 w-full h-full leading-none px-4">
                <Bullet type={isActive && 'active'} />
                <span className="font-semibold text-xl">{label}</span>
              </span>
            </NavLink>
          </ListItem>
        );
      })}
    </ul>
  );
};

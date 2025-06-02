import { NavLink } from 'react-router-dom';
import { ListItem, Submenu } from '@components';
import { useMenuContext } from '@contexts';
import styles from './Menu.module.css';

export const DesktopMenu = ({ options }) => {
  const { openIndex, setOpenIndex } = useMenuContext();

  return (
    <ul className={styles.desktopMenu} onClick={() => setOpenIndex(null)}>
      {options.map((option, i) => {
        const { label, submenu, titleKey, titleStyle, url } = option;
        return (
          <ListItem
            key={i}
            variant="desktopMenu"
            handleMouseEnter={() => setOpenIndex(i)}
            handleMouseLeave={() => setOpenIndex(null)}
          >
            <NavLink
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? 'active-link' : ''}`
              }
              to={url}
              state={{ titleKey: titleKey, titleStyle: titleStyle }}
            >
              {label}
            </NavLink>
            {submenu && (
              <Submenu
                variant="desktopSubmenu"
                options={submenu}
                index={i}
                isLargeViewport={true}
                isOpen={openIndex === i}
              />
            )}
          </ListItem>
        );
      })}
    </ul>
  );
};

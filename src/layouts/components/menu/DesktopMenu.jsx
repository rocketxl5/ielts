import { NavLink } from 'react-router-dom';
import { ListItem } from '../../../components/listItem/ListItem';
import { Submenu } from './Submenu';
import { useMenuContext } from '../../../contexts/menu/useMenuContext';
import styles from './Menu.module.css';

export const DesktopMenu = ({ options }) => {
  const { openIndex, setOpenIndex } = useMenuContext();

  return (
    <ul className={styles.desktopMenu} onClick={() => setOpenIndex(null)}>
      {options &&
        options.map((option, i) => (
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
              to={option.url}
              state={{ title: option.text }}
            >
              {option.text}
            </NavLink>
            {option.submenu && (
              <Submenu
                variant="desktopSubmenu"
                options={option.submenu}
                index={i}
                isMobile={true}
                isOpen={openIndex === i}
              />
            )}
          </ListItem>
        ))}
    </ul>
  );
};

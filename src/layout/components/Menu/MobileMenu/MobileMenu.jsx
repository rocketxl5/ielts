import { NavLink } from 'react-router-dom';
import { Submenu } from '../Submenu/Submenu';
import { ListItem } from '../../../../components/ListItem/ListItem';
import { useMenuContext } from '../../../../contexts/hooks/useMenuContext';
import styles from './MobileMenu.module.css';

export const MobileMenu = ({ options }) => {
    console.log(options);
    
  const { menuRef, submenuRefs, displayMobileMenu } = useMenuContext();
  // const { menuRef, displayMobileMenu } = useMenuContext();

    return (
      <ul
        id="menu"
        className={`${styles.mobileMenu} ${!displayMobileMenu ? 'left-full' : 'left-[0]'}`}
        ref={menuRef}
      >
        {options.map((option, i) => {
          return (
            <ListItem
              key={i}
              index={i}
              variant='mobileMenu'
              // submenu={option.submenu ? option.submenu : null}
            >
              <NavLink
                className={styles.navLink}
                to={option.url}
              >
                {option.text}
              </NavLink>
               {option.submenu && <Submenu options={option.submenu} ref={submenuRefs.current[i]} isMobile={true} />}
            </ListItem>
          );
        })}
      </ul>
    );
  };
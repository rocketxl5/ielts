
import { NavLink } from 'react-router-dom';
import { Submenu } from '../Submenu/Submenu';
import { ListItem } from '../../../../components/ListItem/ListItem';
import { ExpandBtn } from '../../../../components/Button/ExpandBtn/ExpandBtn';
import { useMenuContext } from '../../../../contexts/hooks/useMenuContext';
import styles from './MobileMenu.module.css';

export const MobileMenu = ({ options }) => {
  const { openIndex, displayMenu } = useMenuContext();

  return (
    <ul
      className={`${styles.mobileMenu} ${
        !displayMenu ? 'left-full' : 'left-[0]'
      }`}
    >
      {options.map((option, i) => {
        return (
          <ListItem key={i} index={i} variant="mobileMenu">
            <div className="flex items-center justify-between w-full">
              <NavLink className={styles.navLink} to={option.url}>
                {option.text}
              </NavLink>
              {option.submenu && (
                <ExpandBtn
                  index={i}
                  isExpanded={openIndex === i}
                  // toggleSubmenu={toggleSubmenu}
                />
              )}
            </div>
            {option.submenu && (
              <Submenu
                options={option.submenu}
                index={i}
                isMobile={true}
                isOpen={openIndex === i}
              />
            )}
          </ListItem>
        );
      })}
    </ul>
  );
};

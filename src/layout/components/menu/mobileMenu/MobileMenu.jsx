
import { NavLink } from 'react-router-dom';
import { Submenu } from '../submenu/Submenu';
import { ListItem } from '../../../../components/listItem/ListItem';
import { ExpandBtn } from '../../../../components/button/expandBtn/ExpandBtn';
import { useMenuContext } from '../../../../contexts/hooks/useMenuContext';
import styles from './MobileMenu.module.css';

export const MobileMenu = ({ options }) => {
  const { openIndex, isMenuOpen } = useMenuContext();

  return (
    <ul
      className={`${styles.mobileMenu} ${
        !isMenuOpen ? 'left-full w-0' : 'left-[0] sm:left-1/2 sm:w-1/2'
      }`}
    >
      {options.map((option, i) => {
        return (
          <ListItem key={i} className="relative m-h-3 bg-sl" index={i}>
            <div className="flex items-center justify-between w-full">
              <NavLink className={styles.navLink} to={option.url}>
                {option.text}
              </NavLink>
              {option.submenu && (
                <ExpandBtn index={i} isExpanded={openIndex === i} />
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

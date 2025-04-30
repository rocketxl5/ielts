import { Icon } from '../../../components/icon/Icon';
import { Button } from '../../../components/button/Button';
import { ExpandBtn } from '../../../components/button/expandBtn/ExpandBtn';
import { ListItem } from '../../../components/listItem/ListItem';
import { NavLink } from 'react-router-dom';
import { Submenu } from './Submenu';
import { useMenuContext } from '../../../contexts/menu/useMenuContext';
import styles from './Menu.module.css';

export const MobileMenu = ({ options }) => {
  const { openIndex, isOpenMenu, setOpenIndex } = useMenuContext();

  return (
    <ul
      className={`${styles.mobileMenu} ${
        !isOpenMenu ? 'left-full w-0' : 'left-[0] sm:left-1/2 sm:w-1/2'
      }`}
    >
      {options.map((option, i) => {
        return (
          <ListItem key={i}>
            <div className="flex items-center justify-between w-full">
              <NavLink className={styles.navLink} to={option.url}>
                {option.text}
              </NavLink>
              {option.submenu && (
                <Button
                  className="expandBtn expand-btn"
                  name="expandBtn"
                  aria-controls={`submenu-${i}`}
                  aria-expanded={openIndex === i}
                  handleClick={() => setOpenIndex(i !== openIndex ? i : null)}
                >
                  {
                    <Icon
                      type={'expand'}
                      value={{ className: 'w-[30px] h-[30px] dark-icon' }}
                    />
                  }
                </Button>
                // <ExpandBtn index={i} isExpanded={openIndex === i} />
              )}
            </div>
            {option.submenu && (
              <Submenu
                variant="mobileSubmenu"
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

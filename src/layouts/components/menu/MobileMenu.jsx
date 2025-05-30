import { NavLink } from 'react-router-dom';
import { Button, ListItem } from '@components';
import { Submenu } from './Submenu';
import { useMenuContext } from '@contexts';
import styles from './Menu.module.css';

export const MobileMenu = ({ options }) => {
  const { openIndex, isOpenMenu } = useMenuContext();

  return (
    <ul
      className={`${styles.mobileMenu} ${
        !isOpenMenu ? 'left-full w-0' : 'left-[0] sm:left-1/2 sm:w-1/2'
      }`}
    >
      {options.map((option, i) => {
        const { label, submenu, titleKey, titleStyle, url } = option;
        return (
          <ListItem key={i}>
            <div className="flex items-center justify-between w-full">
              <NavLink
                className={styles.navLink}
                to={url}
                state={{ titleKey: titleKey, titleStyle: titleStyle }}
              >
                <span className="text-xl font-semibold text-slate-900">
                  {label}
                </span>
              </NavLink>
              {submenu && (
                <Button.Expand index={i} value={{ className: 'dark-icon' }} />
              )}
            </div>
            {submenu && (
              <Submenu
                variant="mobileSubmenu"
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

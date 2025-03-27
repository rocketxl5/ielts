import { NavLink } from 'react-router-dom';
import { Submenu } from '../Submenu';
import { ListItem } from '../../../../components/ListItem';
import { useMenuContext } from '../../../../contexts/hooks/useMenuContext';
import styles from './MobileMenu.module.css';

export const MobileMenu = ({ options }) => {
    console.log(options);
  const { menuRef, submenuRefs, displayMobileMenu } = useMenuContext();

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
              style="relative flex items-center bg-slate-100 h-12"
            //   submenu={option.submenu ? option.submenu : null}
            >
              <NavLink
                className="flex-1 h-12 text-xl font-light pl-6 leading-[3rem] border-b border-slate-200"
                to={option.url}
              >
                {option.text}
              </NavLink>
               {option.submenu && <Submenu options={option.submenu} ref={submenuRefs.current[i]}/>}
            </ListItem>
          );
        })}
      </ul>
    );
  };
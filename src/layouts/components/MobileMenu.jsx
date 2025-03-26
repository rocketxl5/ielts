import { ListItem } from '../../components/ListItem'; // Assuming ListItem is used for individual items
import { NavLink } from 'react-router-dom';
import { Submenu } from './Submenu'; // Assuming Submenu handles submenu items
// import { useMenuContext } from '../../contexts/hooks/useMenuContext';
import { useMobileMenu } from '../../hooks/useMobileMenu';

export const MobileMenu = ({ options }) => {
    // console.log(options);
  const { menuRef, submenuRefs} = useMobileMenu();
    return (
      <ul
        id="menu"
        className="fixed left-full flex flex-col min-h-[calc(100vh-48px)] overflow-y-hidden transition-all duration-200 ease-linear w-full bg-slate-100 border-t border-slate-100"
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
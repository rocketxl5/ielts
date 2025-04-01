import { NavLink } from 'react-router-dom';
import { ListItem } from '../../../../components/ListItem/ListItem';
import { Submenu } from '../submenu/Submenu';

export const DesktopMenu = ({ options }) => {
  return (
    <ul
      id="menu"
      className="menu w-full bg-slate-100 border-t border-slate-100"
    >
      {options.map((option, i) => (
        <ListItem key={i} style="relative flex items-center bg-slate-100 h-12">
          <NavLink
            className="flex-1 h-12 text-xl font-light pl-6 leading-[3rem] border-b border-slate-200"
            to={option.url}
          >
            {option.text}
          </NavLink>
          {/* {option.submenu && <Submenu submenu={option.submenu} />} */}
        </ListItem>
      ))}
    </ul>
  );
};

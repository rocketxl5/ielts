import { ListItem } from '../../components/ListItem'; // Assuming ListItem is used for individual items
import { NavLink } from 'react-router-dom';
import { Submenu } from './Submenu'; // Assuming Submenu handles submenu items
// import { useMenuContext } from '../../contexts/hooks/useMenuContext';

export const DesktopMenu = ({ options }) => {
  console.log(options);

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

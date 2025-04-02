import { NavLink } from 'react-router-dom';
import { ListItem } from '../../../../components/listItem/ListItem';
import { Submenu } from '../submenu/Submenu';

export const DesktopMenu = ({ options }) => {
  return (
    <ul className="flex items-center gap-6 w-full text-slate-100 bg-slate-800">
      {options &&
        options.map((option, i) => (
          <ListItem key={i} style="relative flex items-center">
            <NavLink
              className="flex-1 text-xl font-light leading-[3rem]"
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

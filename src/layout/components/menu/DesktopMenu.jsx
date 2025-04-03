import { NavLink } from 'react-router-dom';
import { ListItem } from '../../../components/listItem/ListItem';
import { Submenu } from './Submenu';
import styles from './Styles.module.css'

export const DesktopMenu = ({ options }) => {
  return (
    <ul className={styles.desktopMenu}>
      {options &&
        options.map((option, i) => (
          <ListItem key={i} style="relative flex items-center">
            <NavLink
              className="flex-1 text-xl font-normal leading-[3rem]"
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

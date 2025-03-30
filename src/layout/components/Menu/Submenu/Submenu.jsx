import { NavLink } from 'react-router-dom';
import styles from './Submenu.module.css';

export const Submenu = ({ options, index, isOpen }) => {
  return (
    <ul
      id={`submenu-${index}`}
      className={`${styles.mobileSubmenu} ${isOpen ? styles.open : ''}`}
      role="menu"
    >
      {options.map((option, i) => {
        return (
          <li
            key={i}
            className="flex items-center border-b  border-slate-100 bg-slate-50"
          >
            <NavLink
              className="flex-1 min-h-12 pl-10 font-light text-slate-900"
              to={option.url}
            >
              <div className="leading-[3rem] text-lg h-full flex items-center gap-4">
                {option.image && (
                  <img
                    className="max-w-8 h-fit aspect-square rounded-full bg-no-repeat bg-slate-100"
                    src={option.image.src}
                    alt={option.image.alt}
                  />
                )}
                {option.text}
              </div>
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
};

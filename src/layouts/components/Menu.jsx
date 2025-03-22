import { useAuthContext } from '../../contexts/hooks/useAuthContext';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
import ListItem from '../../components/ListItem'; // Assuming ListItem is used for individual items
import { NavLink } from 'react-router-dom';
import Submenu from './Submenu'; // Assuming Submenu handles submenu items

const Menu = ({ isMobile }) => {
  const { auth } = useAuthContext(); // Check if the user is authenticated
  const { translate } = useTranslationContext();
    const options = !auth ? translate('menu.options') : translate('menu.authOptions'); 
 
  // Translate the menu options before rendering
  const translatedOptions = options.map((option) => ({
    ...option,
    text: translate(option.text), // Translate the text of each menu item
    submenu: option.submenu
      ? option.submenu.map((submenuItem) => ({
          ...submenuItem,
          text: translate(submenuItem.text), // Translate submenu text
        }))
      : [],
  }));

  return (
    <ul
      id="menu"
      className={`menu w-full bg-slate-100 border-t border-slate-100 ${isMobile ? 'h-screen' : ''}`}
    >
      {translatedOptions.map((option, i) => (
        <ListItem key={i} style="relative flex items-center bg-slate-100 h-12">
          <NavLink
            className="flex-1 h-12 text-xl font-light pl-6 leading-[3rem] border-b border-slate-200"
            to={option.url}
          >
            {option.text}
          </NavLink>

          {/* If the item has a submenu, render it */}
          {option.submenu && <Submenu submenu={option.submenu} />}
        </ListItem>
      ))}
    </ul>
  );
};
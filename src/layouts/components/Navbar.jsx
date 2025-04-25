import { Link } from 'react-router-dom';
import { DesktopMenu } from './menu/DesktopMenu';
import { Icon } from '../../components/icon/Icon';
import { MobileMenu } from './menu/MobileMenu';
import { ReactIconBtn } from '../../components/button/reactIconBtn/ReactIconBtn';
import { HamburgerBtn } from '../../components/button/hamburgerBtn/HamburgerBtn';
import { TranslationBtn } from '../../components/button/translationBtn/TranslationBtn';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';
import { groupByType } from '../../assets/utils/groupByType';

const value = {
  color: '#F1F5F9',
  size: '2rem',
};

export const Navbar = ({ auth, isMobile }) => {
  const { translate } = useTranslationContext();
  const menu = translate(!auth ? 'publicMenu' : 'authMenu');
  const icons = groupByType(translate('icons.navigation'));

  const { signin, cart } = icons;

  return (
    <div className="flex gap-8 h-full">
      {/* Ensure the menu expands properly on mobile */}
      <nav
        className={isMobile ? 'absolute top-14 h-0 w-0 z-10 sm:w-1/2' : 'flex'}
      >
        {isMobile ? (
          <MobileMenu options={menu} />
        ) : (
          <DesktopMenu options={menu} />
        )}
      </nav>
      <div
        className={`grid grid-cols-[48px_48px_48px_48px] justify-items-center items-center h-full ${
          !isMobile && 'grid-cols-[56px_56px_56px]'
        }`}
      >
        <TranslationBtn />
        {/* Signin button */}
        {!auth && (
          <Link
            className="flex items-center justify-center w-full h-full bg-transparent border-none"
            to={signin.url}
            state={{ title: signin.text }}
          >
            <Icon type={signin.name} value={value} />
          </Link>
        )}
        {/* Cart button */}
        <Link
          className="flex items-center justify-center w-full h-full bg-transparent border-none"
          to={cart.url}
          state={{ title: cart.text }}
        >
          <Icon type={cart.name} value={value} />
        </Link>
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <HamburgerBtn />}
      </div>
    </div>
  );
};

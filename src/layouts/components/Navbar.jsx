import { LinkIcon } from '../../components/link/LinkIcon';
import { HamburgerBtn } from '../../components/button/hamburgerBtn/HamburgerBtn';
import { TranslationBtn } from '../../components/button/translationBtn/TranslationBtn';
import { MobileMenu } from './menu/MobileMenu';
import { DesktopMenu } from './menu/DesktopMenu';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';
import { groupByType } from '../../assets/utils/groupByType';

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
        className={`grid grid-cols-[48px_48px_48px_48px] text-l justify-items-center items-center h-full ${
          !isMobile && 'grid-cols-[56px_56px_56px]'
        }`}
      >
        <TranslationBtn />
        {/* Signin button */}
        {!auth && <LinkIcon icon="signin" to={signin.url} />}
        {/* Cart button */}
        <LinkIcon icon="cart" to={cart.url} />
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <HamburgerBtn />}
      </div>
    </div>
  );
};

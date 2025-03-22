import { Menu } from './Menu';
import { AuthBtn } from './../../components/buttons/AuthBtn';
import { CartBtn } from './../../components/buttons/CartBtn';
import { HamburgerBtn } from './../../components/buttons/HamburgerBtn';
import { TranslationBtn } from './../../components/buttons/TranslationBtn';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';

export const Navbar = () => {
  const { isMobile } = useViewportContext();

  return (
    <div className="ml-auto h-full">
      <div className="navbar">
        {isMobile && <TranslationBtn />}
        <AuthBtn/>
        <CartBtn />
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <HamburgerBtn />}
      </div>
      {/* Ensure the menu expands properly on mobile */}
      <nav className="absolute top-12 h-0 w-0 z-10">
        <Menu isMobile={isMobile} />
      </nav>
    </div>
  );
};

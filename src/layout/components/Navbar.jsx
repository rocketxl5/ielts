import { DesktopMenu } from './Menu/DesktopMenu/DesktopMenu';
import { MobileMenu } from './Menu/MobileMenu/MobileMenu';
import { AuthBtn } from '../../components/Button/AuthBtn/AuthBtn';
import { CartBtn } from '../../components/Button/CartBtn/CartBtn';
import { HamburgerBtn } from '../../components/Button/HamburgerBtn/HamburgerBtn';
import { TranslationBtn } from '../../components/Button/TranslationBtn/TranslationBtn';
import { useMergeData } from '../../hooks/useMergeData';

export const Navbar = ({ auth, isMobile }) => {
  const { mergedData } = useMergeData(!auth ? 'publicNav' : 'authNav');
  return (
    <div className="ml-auto h-full">
      <div className="grid grid-cols-[48px_48px_48px_48px] justify-items-center items-center h-full w-full">
        <TranslationBtn />
        <AuthBtn />
        <CartBtn />
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <HamburgerBtn />}
      </div>
      {/* Ensure the menu expands properly on mobile */}
      <nav className="absolute top-12 h-0 w-0 z-10">
        {isMobile && mergedData ? (
          <MobileMenu options={mergedData} />
        ) : (
          <></>
          // <DesktopMenu options={values} />
        )}
      </nav>
    </div>
  );
};

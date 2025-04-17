import { useNavigate } from 'react-router-dom';
import { DesktopMenu } from './menu/DesktopMenu';
import { MobileMenu } from './menu/MobileMenu';
import { ReactIconBtn } from '../../components/button/reactIconBtn/ReactIconBtn';
import { HamburgerBtn } from '../../components/button/hamburgerBtn/HamburgerBtn';
import { TranslationBtn } from '../../components/button/translationBtn/TranslationBtn';
import { useTranslationContext } from '../../contexts/translation/useTranslationContext';

const value = {
  color: '#F1F5F9',
  size: '2rem',
};

export const Navbar = ({ auth, isMobile }) => {
  const navigate = useNavigate();
  const { translate } = useTranslationContext();
  const menu = translate('publicNav');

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
          <ReactIconBtn
            icon={{ type: 'signin', value: value, variant: 'headerIconBtn' }}
            handleClick={() => navigate('./signin')}
          />
        )}
        {/* Cart button */}
        <ReactIconBtn
          icon={{ type: 'cart', value: value, variant: 'headerIconBtn' }}
          handleClick={() => navigate('./cart')}
        />
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <HamburgerBtn />}
      </div>
    </div>
  );
};

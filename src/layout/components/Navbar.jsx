import { useNavigate } from 'react-router-dom';
import { DesktopMenu } from './Menu/DesktopMenu/DesktopMenu';
import { MobileMenu } from './Menu/MobileMenu/MobileMenu';
import { ReactIconBtn } from '../../components/Button/ReactIconBtn/ReactIconBtn';
import { HamburgerBtn } from '../../components/Button/HamburgerBtn/HamburgerBtn';
import { TranslationBtn } from '../../components/Button/TranslationBtn/TranslationBtn';
import { useMergeArrays } from '../../hooks/useMergeArrays';

const navIcon = {
  color: '#F1F5F9',
  size: '30px',
};

export const Navbar = ({ auth, isMobile }) => {
  const navigate = useNavigate();
  const { mergedArrays } = useMergeArrays(!auth ? 'publicNav' : 'authNav');
  return (
    <div className="ml-auto h-full">
      <div className="grid grid-cols-[48px_48px_48px_48px] justify-items-center items-center h-full w-full">
        <TranslationBtn />
        {/* Signin button */}
        {!auth && (
          <ReactIconBtn
            icon={{ type: 'signin', value: navIcon, variant: 'headerIconBtn' }}
            handleClick={() => navigate('./signin')}
          />
        )}
        {/* Cart button */}
        <ReactIconBtn
          icon={{ type: 'cart', value: navIcon, variant: 'headerIconBtn' }}
          handleClick={() => navigate('./cart')}
        />
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <HamburgerBtn />}
      </div>
      {/* Ensure the menu expands properly on mobile */}
      <nav className="absolute top-12 h-0 w-0 z-10">
        {isMobile && mergedArrays ? (
          <MobileMenu options={mergedArrays} />
        ) : (
          <></>
          // <DesktopMenu options={values} />
        )}
      </nav>
    </div>
  );
};

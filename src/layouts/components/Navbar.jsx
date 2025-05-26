import { Button, LinkIcon } from '@components';
import { DesktopMenu, MobileMenu } from '@layouts';
import { useTranslationContext } from '@contexts';

export const Navbar = ({ auth, isMobile }) => {
  const { translate } = useTranslationContext();
  const icon = translate(!auth ? 'app.icon.public' : 'app.icon.auth');
  const menu = translate(!auth ? 'public.menu' : 'auth.menu');
  console.log(menu);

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
      {/* Header Icons */}
      <div
        className={`grid grid-cols-[48px_48px_48px_48px] text-l justify-items-center items-center h-full ${
          !isMobile && 'grid-cols-[56px_56px_56px]'
        }`}
      >
        <Button.Translation />
        {/* Signin button */}
        {!auth && <LinkIcon {...icon?.signin} />}
        {/* Cart button */}
        <LinkIcon {...icon?.cart} />
        {/* Only render HamburgerBtn on mobile */}
        {isMobile && <Button.Hamburger />}
      </div>
    </div>
  );
};

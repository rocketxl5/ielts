import { Button, Icon, DesktopMenu, MobileMenu } from '@components';
import { useTranslationContext } from '@contexts';

export const Navbar = ({ auth, isLargeViewport }) => {
  const { translate } = useTranslationContext();
  const icon = translate(!auth ? 'app.icon.public' : 'app.icon.auth');
  const menu = translate(!auth ? 'public.menu' : 'auth.menu');
  return (
    <div className="flex gap-8 h-full">
      {/* Ensure the menu expands properly on mobile */}
      <nav
        className={
          isLargeViewport ? 'absolute top-14 h-0 w-0 z-10 sm:w-1/2' : 'flex'
        }
      >
        {isLargeViewport ? (
          <MobileMenu options={menu} />
        ) : (
          <DesktopMenu options={menu} />
        )}
      </nav>
      {/* Header Icons */}
      <div
        className={`grid grid-cols-[48px_48px_48px_48px] text-l justify-items-center items-center h-full ${
          !isLargeViewport && 'grid-cols-[56px_56px_56px]'
        }`}
      >
        <Button.Translation />
        {/* Signin button */}
        {!auth && (
          <Button.Base
            type={'link'}
            size={'fixedSm'}
            variant={'nav'}
            to={'/signin'}
          >
            {<Icon.Lucide type="signin" variant={'light'} size="full" />}
          </Button.Base>
        )}
        {/* Cart button */}
        <Button.Base
          type={'link'}
          size={'fixedSm'}
          variant={'nav'}
          to={'/signin'}
        >
          {<Icon.Lucide type={'cart'} variant={'light'} size={'full'} />}
        </Button.Base>
        {/* Only render HamburgerBtn on mobile */}
        {isLargeViewport && <Button.Hamburger />}
      </div>
    </div>
  );
};

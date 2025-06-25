import { Icon } from '@components';
import { useMenuContext } from '@contexts';

export const HamburgerBtn = () => {
  const { isOpenMenu, toggleMenu } = useMenuContext();

  return (
    <button
      type="button"
      className="hamburger"
      name="hamburger"
      aria-controls="mobile-menu"
      aria-expanded={isOpenMenu}
      aria-label="Toggle menu"
      onClick={toggleMenu}
    >
      <Icon.Hamburger />
    </button>
  );
};


import { Button, Icon} from '@components';
import { useMenuContext } from '../../../contexts/menu/useMenuContext';

export const HamburgerBtn = () => {
  const { isOpenMenu, toggleMenu } = useMenuContext();

  return (
    <Button.Base
      className="hamburger-btn"
      name="hamburger-btn"
      aria-controls="mobile-menu"
      aria-expanded={isOpenMenu}
      aria-label="Toggle menu"
      handleClick={() => toggleMenu()}
    >
      {<Icon.Hamburger type={'hamburger'} value={{ className: 'light-icon' }} />}
    </Button.Base>
  );
};

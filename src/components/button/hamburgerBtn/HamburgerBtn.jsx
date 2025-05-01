
import { Button } from '../Button';
import { Icon } from '../../icon/Icon';
import { useMenuContext } from '../../../contexts/menu/useMenuContext';

export const HamburgerBtn = () => {
  const { isOpenMenu, toggleMenu } = useMenuContext();

  return (
    <Button
      className="hamburger-btn"
      name="hamburger-btn"
      aria-controls="mobile-menu"
      aria-expanded={isOpenMenu}
      aria-label="Toggle menu"
      handleClick={() => toggleMenu()}
    >
      {<Icon type={'hamburger'} value={{ className: 'light-icon' }} />}
    </Button>
  );
};

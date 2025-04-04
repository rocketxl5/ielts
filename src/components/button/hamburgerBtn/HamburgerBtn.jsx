
import { Button } from '../Button';
import { useMenuContext } from '../../../contexts/hooks/useMenuContext';

export const HamburgerBtn = () => {
  const { isOpenMenu, toggleMenu } = useMenuContext();

  return (
    <Button
      className="hamburgerBtn"
      variant="headerIconBtn"
      name="hamburgerBtn"
      aria-controls="mobile-menu"
      aria-expanded={isOpenMenu}
      aria-label="Toggle menu"
      handleClick={() => toggleMenu()}
    >
      <svg viewBox="0 0 100 100" fill="#F1F5F9" width="30">
        <rect
          className="line top"
          width="90"
          height="12"
          x="5"
          y="15"
          rx="5"
        ></rect>
        <rect
          className="line middle"
          width="90"
          height="12"
          x="5"
          y="45"
          rx="5"
        ></rect>
        <rect
          className="line bottom"
          width="90"
          height="12"
          x="5"
          y="75"
          rx="5"
        ></rect>
      </svg>
    </Button>
  );
};

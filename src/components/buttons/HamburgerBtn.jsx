import { Button } from '../Button';
import { useMenu } from '../../contexts/hooks/useMenu';
import { useMenuContext } from '../../contexts/hooks/useMenuContext';

export const HamburgerBtn = () => {
  const { hamburgerRef } = useMenu();
  const { toggleMenu } = useMenuContext();

  return (
    <Button
      style='hamburger'
      name='hamburger'
      title='Menu'
      aria-expanded="false"
      aria-label="open menu"
      aria-controls="navigation"
      onClick={() => toggleMenu()}
      ref={hamburgerRef}
    >
      {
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
      }
    </Button>
  );
};

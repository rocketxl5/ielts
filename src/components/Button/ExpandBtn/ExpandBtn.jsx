import { Button } from '../Button';
import { Icon } from '../../Icon/Icon';
import { useMenuContext } from '../../../contexts/hooks/useMenuContext';

export const ExpandBtn = ({ index, isExpanded }) => {
  const { openIndex, setOpenIndex } = useMenuContext();

  return (
    <Button
      className="expandBtn"
      variant="expandBtn"
      name="expandBtn"
      ariaExpanded={isExpanded}
      ariaControls={`submenu-${index}`}
      ariaLabel="expand button"
      handleClick={() => setOpenIndex(index !== openIndex ? index : null)}
    >
      <svg fill="#1D293D" viewBox="0 0 100 100" width="30">
        {/* <svg fill="#F1F5F9" viewBox="0 0 100 100" width="30"> */}
        <rect
          className="line left"
          width="50"
          height="12"
          x="30"
          y="60"
          rx="5"
        ></rect>
        <rect
          className="line right"
          width="50"
          height="12"
          x="20"
          y="60"
          rx="5"
        ></rect>
      </svg>
    </Button>
  );
};

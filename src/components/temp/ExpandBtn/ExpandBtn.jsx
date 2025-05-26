import { Button, Icon } from '@components';
import { useMenuContext } from '../../../contexts/menu/useMenuContext';

export const ExpandBtn = ({ index, value }) => {
  const { openIndex, setOpenIndex } = useMenuContext();
  return (
    <Button.Base
      className="expand-btn"
      name="expand-btn"
      aria-controls={`submenu-${index}`}
      aria-expanded={openIndex === index}
      handleClick={() => setOpenIndex(index !== openIndex ? index : null)}
    >
      {<Icon.Expand {...value} />}
    </Button.Base>
  );
};

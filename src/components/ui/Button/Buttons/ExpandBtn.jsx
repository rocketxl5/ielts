import { Button, Icon } from '@components';
import { useMenuContext } from '@contexts';

export const ExpandBtn = ({ index, value }) => {
  const { openIndex, setOpenIndex } = useMenuContext();
  return (
    <button
      className="expand"
      name="expand"
      aria-controls={`submenu-${index}`}
      aria-expanded={openIndex === index}
      onClick={() => setOpenIndex(index !== openIndex ? index : null)}
    >
      {<Icon.Expand {...value} />}
    </button>
  );
};

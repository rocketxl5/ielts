import { Button } from '../Button';
import { Icon } from '../../icon/Icon';
import { useMenuContext } from '../../../contexts/menu/useMenuContext';

export const ExpandBtn = ({index}) => {
    const {openIndex, setOpenIndex} = useMenuContext();
  return  <Button
  className="expand-btn"
  name="expand-btn"
  aria-controls={`submenu-${index}`}
  aria-expanded={openIndex === index}
  handleClick={() => setOpenIndex(index !== openIndex ? index : null)}
>
  {<Icon type={'expand'} value={{ className: 'dark-icon' }} />}
</Button>
};

import { Button } from './button/Button';
import { Icon } from './icon/Icon';
export const Arrows = ({ options, slideHandler }) => {
  return options.map((option, i) => (
    <Button
      key={i}
      className={option === 'next' ? 'right-4' : 'left-4'}
      variant="arrowBtn"
      handleClick={() => slideHandler(option)}
    >
      {<Icon type={option} value={{ size: '1.5rem', color: '#1C1917' }} />}
    </Button>
  ));
};

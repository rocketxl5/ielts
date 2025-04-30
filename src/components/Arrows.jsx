import { Button } from './button/Button';
import { Icon } from './icon/Icon';

export const Arrows = ({ options, slideHandler }) => {
  return options.map((option, i) => (
    <Button
      key={i}
      className={`${option.className} side-btn`}
      name="arrowBtn"
      handleClick={() => slideHandler(option.type)}
    >
      {<Icon type={option.type} value={{ size: '2rem', color: '#1C1917' }} />}
    </Button>
  ));
};

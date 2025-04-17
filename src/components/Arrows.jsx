import { Button } from './button/Button';
import { Icon } from './icon/Icon';

export const Arrows = ({ options, coordinates, slideHandler }) => {
  return options.map((option, i) => (
    <Button
      key={i}
      className={coordinates[i]}
      variant="arrowBtn"
      handleClick={() => slideHandler(option)}
    >
      {<Icon type={option} value={{ size: '2rem', color: '#1C1917' }} />}
    </Button>
  ));
};

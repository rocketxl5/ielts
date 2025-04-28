import { Button } from './button/Button';
import { Icon } from './icon/Icon';

export const Arrows = ({ coordinates, options, variant, slideHandler }) => {
  return options.map((option, i) => (
    <Button
      key={i}
      className={coordinates[i]}
      variant={variant}
      handleClick={() => slideHandler(option)}
    >
      {<Icon type={option} value={{ size: '2rem', color: '#1C1917' }} />}
    </Button>
  ));
};

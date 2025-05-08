import { Button, Icon } from '@components';

export const Arrows = ({ options, slideHandler }) => {
  return options.map((option, i) => (
    <Button.Base
      key={i}
      className={`${option.className} side-btn`}
      name="arrowBtn"
      handleClick={() => slideHandler(option.type)}
    >
      {
        <Icon.React
          type={option.type}
          value={{ size: '2rem', color: '#1C1917' }}
        />
      }
    </Button.Base>
  ));
};

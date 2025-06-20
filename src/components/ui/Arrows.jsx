import { Button, Icon } from '@components';

export const Arrows = ({ options, slideHandler }) => {
  return options.map((option, i) => {
    const { className, type } = option;
    return (
      <Button.Base
        key={i}
        className={`${className} side-btn`}
        name="arrowBtn"
        handleClick={() => slideHandler(type)}
      >
        {
          <Icon.Lucide
            type={type}
            className={`w-12 h-12 text-stone-600 ${type === 'next' ? 'translate-x-0.5' : '-translate-x-0.5'}`}
          />
        }
      </Button.Base>
    );
  });
};

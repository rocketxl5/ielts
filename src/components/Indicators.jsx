import { Button, Icon } from '@components';

const settings = {
  carousel: {
    bottom: '2rem',
  },
  scroller: {
    bottom: '0.5rem',
  },
};
export const Indicators = ({
  count,
  disabled,
  indicators,
  slideHandler,
  variant,
}) => {
  return (
    <div
      className="absolute left-0 right-0 flex gap-4 mx-auto w-fit"
      style={{ bottom: settings[variant].bottom }}
    >
      {[...Array(count).keys()].map((_, i) => (
        <Button.Base
          key={i}
          variant="headerIconBtn"
          disabled={disabled}
          handleClick={() => {
            if (!disabled && !indicators.includes(i)) {
              slideHandler(i);
            }
          }}
        >
          <Icon.React
            type="dot"
            value={{
              size: '1.5rem',
              color: indicators.includes(i) ? '#0080c8' : '#e2e8f0',
            }}
          />
        </Button.Base>
      ))}
    </div>
  );
};

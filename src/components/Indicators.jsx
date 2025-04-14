// import { ReactIconBtn } from './button/reactIconBtn/ReactIconBtn';
import { Button } from './button/Button';
import { Icon } from './icon/Icon';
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
        <Button
          key={i}
          variant="headerIconBtn"
          disabled={disabled}
          handleClick={() => slideHandler(parseInt(i))}
        >
          <Icon
            type="indicator"
            value={{
              size: '1.5rem',
              color: indicators.includes(i) ? '#0080c8' : '#e2e8f0',
            }}
          />
        </Button>
      ))}
    </div>
  );
};
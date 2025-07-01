import { Button, Icon } from '@components';
import { cn } from '@utils';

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
      className="absolute inset-x-0 mx-auto bottom-4 flex justify-center gap-4"
      style={{ bottom: settings[variant].bottom }}
    >
      {[...Array(count).keys()].map((_, i) => (
        <Button.Base
          size="xsm"
          variant="base"
          key={i}
          disabled={disabled}
          onClick={() => {
            if (!disabled && !indicators.includes(i)) {
              slideHandler(i);
            }
          }}
        >
          <Icon.Dot
            className={`w-4 h-4 ${
              indicators.includes(i) ? 'text-sky-600' : 'text-slate-200'
            }`}
          />
        </Button.Base>
      ))}
    </div>
  );
};

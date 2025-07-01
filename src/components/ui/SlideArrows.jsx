import { Button, Icon } from '@components';

const layoutPosition = {
  default: {
    container: 'absolute top-1/2 -translate-y-1/2 inset-x-0',
    position: {
      next: 'right-4',
      prev: 'left-4',
    },
  },
  hero: {
    container: 'absolute top-1/2 -translate-y-1/2 inset-x-0',
    position: {
      next: 'right-4 2xl:right-12',
      prev: 'left-4 2xl:left-12',
    },
    size: 'fixedMd'
  },
  scroller: {
    container: 'absolute top-0 h-full inset-x-0',
    position: {
      next: 'right-[-4.5rem]',
      prev: 'left-[-4.5rem]',
    },
    size: 'fixedMd'
  },
};

const Arrow = ({ direction, position, size, onClick }) => { 
  return (
    <Button.Base
      className={position}
      size={size}
      variant="icon"
      onClick={() => onClick(direction)}
    >
      {
        <Icon.Lucide
          type={direction}
          className={direction === 'next' ? 'translate-x-0.5' : '-translate-x-0.5'}
          size="full"
          variant="dark"
        />
      }
    </Button.Base>
  );
};

export const SlideArrows = ({
  onClick,
  layout = 'default', // optional variant for layout adjustment
  className = '',
}) => {
const { container, position, size } = layoutPosition[layout];

  return (
    <div className={`${container} ${className}`}>
      <Arrow
        direction="previous"
        onClick={onClick}
        position={position.prev}
        size={size}
      />
      <Arrow
        direction="next"
        onClick={onClick}
        position={position.next}
        size={size}
      />
    </div>
  );
};

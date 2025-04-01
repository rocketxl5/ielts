import { ReactIconBtn } from './Button/ReactIconBtn/ReactIconBtn';

export const Indicators = ({ count, currentIndex, slideHandler }) => {
  return (
    <div className="absolute bottom-8 left-0 right-0 flex gap-4 mx-auto w-fit z-10">
      {[...Array(count).keys()].map((_, i) => (
        <ReactIconBtn
          key={i}
          icon={{
            type: 'indicator',
            value: {
              size: '1.5rem',
              color: currentIndex === i + 1 ? '#0080c8' : '#e2e8f0',
            },
            variant: 'headerIconBtn',
          }}
          handleClick={() => slideHandler(parseInt(i))}
        />
      ))}
    </div>
  );
};

// import { ReactIconBtn } from './button/reactIconBtn/ReactIconBtn';
import { Button } from './button/Button';
import { Icon } from './icon/Icon';
export const Indicators = ({ count, currentIndex, slideHandler, disabled }) => {
  console.log(currentIndex);
  
  return (
    <div className="absolute bottom-8 left-0 right-0 flex gap-4 mx-auto w-fit">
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
              color: currentIndex === i + 1 ? '#0080c8' : '#e2e8f0',
            }}
          />
        </Button>
      ))}
    </div>
  );
};

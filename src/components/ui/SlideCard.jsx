import { Link } from 'react-router-dom';
import { Button } from '@components';
import { useViewportContext } from '@contexts';

export const SlideCard = ({ card }) => {
  const { position, text, title, button } = card;
  const { label, ...rest } = button;
  const { isSmallViewport } = useViewportContext();
  const positionClasses = {
    left: `
      2xsm:left-1/2 2xsm:-translate-x-1/2
      xsm:left-1/2 xsm:-translate-x-[calc(50%+100px)]
      sm:left-1/2 sm:-translate-x-[calc(50%+90px)]
      md:left-1/2 md:-translate-x-[calc(50%+120px)]
      lg:left-1/2 lg:-translate-x-[calc(50%+225px)]
      xl:left-1/2 xl:-translate-x-[calc(50%+275px)]
      3xl:left-1/2 3xl:-translate-x-[calc(50%+350px)]
    `,
    right: `
      2xsm:left-1/2 2xsm:-translate-x-1/2
      xsm:left-1/2 xsm:-translate-x-[calc(50%-100px)]
      sm:left-1/2 sm:-translate-x-[calc(50%-90px)]
      md:left-1/2 md:-translate-x-[calc(50%-120px)]
      lg:left-1/2 lg:-translate-x-[calc(50%-225px)]
      xl:left-1/2 xl:-translate-x-[calc(50%-275px)]
      3xl:left-1/2 3xl:-translate-x-[calc(50%-350px)]
    `,
  };
  return (
    <div
      className={`
      absolute 
      top-1/2 
      -translate-y-1/2 
      2xsm:top-4 
      2xsm:-translate-y-0 
      z-10 
      ${positionClasses[position]}
    `}
    >
      <div className="relative w-[clamp(22rem,35vw,30rem)] 2xsm:w-[90vw] max-w-full">
        {/* Background "glass" layer */}
        <div className="absolute inset-0 bg-slate-50 opacity-75 rounded z-0" />

        {/* Card content */}
        <div className="relative z-10 p-4 flex flex-col min-h-44 xl:min-h-52 h-full shadow-lg">
          <header className="pb-2 mb-2 border-b border-slate-950">
            <h2 className="font-bold text-xl">{title}</h2>
          </header>
          <p className="mb-2 font-semibold text-sm">{text}</p>
          <div className=" flex flex-1 flex-col justify-end ml-auto">
            <Button.Root {...rest} size={null}>
              {label}
            </Button.Root>
          </div>
        </div>
      </div>
    </div>
  );
};

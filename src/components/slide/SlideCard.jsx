import { Link } from 'react-router-dom';

export const SlideCard = ({ card, link }) => {
  const { position, text, title } = card;
  const { caption, url, variant, state } = link;
  const positionClasses = {
    left: '3sm:left-1/2 3sm:-translate-x-1/2 md:left-20 md:translate-x-0 lg:left-36 xl:left-[25vw]',
    right:
      '3sm:left-1/2 3sm:-translate-x-1/2 md:left-auto md:right-20 md:translate-x-0 lg:right-36 xl:right-[25vw]',
    center: 'left-1/2 -translate-x-1/2', // This will ensure centering only when required
  };

  return (
    <div
      className={`absolute top-2 3sm:top-4 md:top-4 lg:top-16 xl:top-24 3xl:top-40 z-10 ${positionClasses[position]}`}
    >
      <div className="relative w-[30vw] 3sm:w-[90vw] sm:w-[30vw] md:w-[44vw] lg:w-[26rem] xl:w-[30rem] max-w-full min-w-[16rem]">
        {/* Background "glass" layer */}
        <div className="absolute inset-0 bg-slate-50 opacity-75 rounded z-0" />

        {/* Card content */}
        <div className="relative z-10 p-4 flex flex-col min-h-44 xl:min-h-52 h-full shadow-lg">
          <header className="pb-2 mb-2 border-b border-slate-950">
            <h2 className="font-bold text-xl">{title}</h2>
          </header>
          <p className="mb-2 font-semibold text-sm">{text}</p>
          <div className=" flex flex-1 flex-col justify-end ml-auto">
            <Link className={variant} to={url} state={{ title: state }}>
              {caption}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

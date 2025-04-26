import { Link } from 'react-router-dom';

export const SlideCard = ({ card, link }) => {
  const { position, text, title } = card;
  const { caption, url, variant, state } = link;

  const positionClasses = {
    left: 'justify-start',
    right: 'justify-end',
    center: 'justify-center',
  };

  return (
    <div
      className={`absolute top-0 flex w-full p-4 md:px-20 md:pt-8 lg:px-36 lg:pt-24 3xl:px-[468px] 3xl:pt-40 z-10 ${positionClasses[position]}`}
    >
      <div className="relative w-full max-w-96 lg:max-w-lg min-w-80 min-h-44 2xl:min-h-52">
        {/* Background "glass" layer */}
        <div className="absolute inset-0 bg-slate-50 opacity-60 rounded z-0" />

        {/* Card content */}
        <div className="relative z-10 p-4 flex flex-col h-full">
          <header className="pb-2 mb-2 border-b border-slate-950">
            <h2 className="font-bold text-xl">{title}</h2>
          </header>
          <p className="mb-2 font-semibold text-sm">{text}</p>
          <div className="mt-auto text-right">
            <Link className={variant} to={url} state={{ title: state }}>
              {caption}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

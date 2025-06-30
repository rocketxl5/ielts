import { Link } from 'react-router-dom';
import { Button } from '@components';

const Flex = ({ header, body, footer, isScrollable = false }) => {
  const wrapperClasses = [
    'w-full',
    'shadow-md',
    'rounded-2xl',
    'bg-slate-50',
    'pb-4',
    isScrollable && 'flex-none snap-start'
  ]
    .filter(Boolean)
    .join(' ');

    console.log(header);
    console.log(body);
    console.log(footer);
    

    // const { image } = header || {};
    // const { text } = body || {};
    // const { cta, link } = footer || {};

  return (
    <div
      className={wrapperClasses}
      // style={isScrollable && { maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full gap-4">
        {/* Header */}
        <header className="w-full rounded-t-2xl border-slate-100">
          {/* {image?.src && (
            <img
              className="inline-block w-full h-auto mb-2 rounded-t-2xl"
              src={image.src}
              alt={image.alt || 'Card image'}
            />
          )} */}
          {/* {title && (
            <h2 className="text-lg sm:text-sm md:text-base lg:text-lg font-semibold tracking-tight leading-snug text-stone-800 text-center bg-slate-50">
              {title}
            </h2>
          )} */}
        </header>

        {/* Body */}
        <div className="flex-1 flex flex-col justify-start bg-slate-50 tracking-tight leading-snug">
          {/* {text && <p className="px-4 sm:text-sm text-stone-700">{text}</p>} */}
        </div>

        {/* Footer */}
        <footer className="px-4 flex justify-evenly gap-2">
          {/* {link?.url && (
            <Link
              to={link.url}
              state={{ title }}
              className="inline-block w-full py-2 text-sm font-semibold text-center text-stone-800 border border-stone-300 bg-slate-50 rounded-lg hover:border-stone-400 transition"
            >
              {link.text}
            </Link>
          )}
          {cta?.text && (
            <Button.Root variant={cta.variant}>{cta.text}</Button.Root>
          )} */}
        </footer>
      </div>
    </div>
  );
};

export default Flex;

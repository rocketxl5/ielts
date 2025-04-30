import { Link } from 'react-router-dom';
import { Button } from '../button/Button';
// import styles from './Card.module.css'
export const Card = ({
  isTitle,
  title,
  header,
  body,
  footer,
  cardWidth,
  isScrollable = false,
}) => {
  const wrapperClasses = [
    'w-full',
    'shadow-md',
    'rounded-2xl',
    'bg-slate-50',
    'pb-4',
    isScrollable && 'flex-none snap-start',
  ]
    .filter(Boolean)
    .join(' ');

  const { image } = header || {};
  const { text } = body || {};
  const { cta, link } = footer || {};

  return (
    <div
      className={wrapperClasses}
      style={isScrollable && { maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full gap-4">
        {/* Header */}
        <header className="w-full rounded-t-2xl border-slate-100">
          {image?.src && (
            <img
              className="inline-block w-full h-auto rounded-t-2xl"
              src={image.src}
              alt={image.alt || 'Card image'}
            />
          )}
          {isTitle && (
            <h2 className="text-lg sm:text-sm md:text-base lg:text-lg font-semibold tracking-tight leading-snug text-stone-800 text-center bg-slate-50">
              {title}
            </h2>
          )}
        </header>

        {/* Body */}
        <div className="flex-1 flex flex-col justify-start bg-slate-50 tracking-tight leading-snug">
          {text && <p className="px-4 sm:text-sm text-stone-700">{text}</p>}
        </div>

        {/* Footer */}
        <footer className="px-4 flex justify-evenly gap-2">
          {link?.url && (
            <Link
              to={link.url}
              state={{ title }}
              // className="inline-block w-full py-2 text-sm font-semibold text-center text-stone-800 border border-stone-300 bg-slate-50 rounded-lg hover:border-stone-400 transition"
              className="link-btn"
            >
              {link.text}
            </Link>
          )}
          {cta?.text && <Button variant={cta.variant}>{cta.text}</Button>}
        </footer>
      </div>
    </div>
  );
};

// (props) => {
//   // console.log(props);
//   const { title, cardWidth, header, body, footer } = props;
//   const { cta } = footer;

//   return (
//     <div
//       className="flex-none w-full snap-start shadow-md rounded-2xl bg-slate-50 pb-4"
//       style={{ maxWidth: cardWidth }}
//     >
//       <div className="flex flex-col h-full gap-4">
//         {/* header */}
//         <header className="w-full rounded-t-2xl border-slate-100">
//           <img
//             className="inline-block w-full h-auto mb-2 rounded-t-2xl"
//             src={header.image.src}
//             alt={header.image.alt}
//           />
//           <h2 className="text-lg sm:text-sm md:text-base lg:text-lg font-semibold tracking-tight leading-snug text-stone-800 text-center bg-slate-50">
//             {body.title}
//           </h2>
//         </header>
//         {/* body */}
//         <div className="flex-1 flex flex-col justify-start bg-slate-50 tracking-tight leading-snug">
//           <p className="px-4 sm:text-sm text-stone-700 line-clamp-3">
//             {body.text}
//           </p>
//         </div>
//         {/* footer */}
//         <footer className="px-4 flex justify-evenly gap-2">
//           <Link
//             to={footer.link.url}
//             state={{ title }}
//             className="inline-block w-full py-2 text-sm font-semibold text-center text-stone-800 border border-stone-300 bg-slate-50 rounded-lg hover:border-stone-400 transition"
//           >
//             {footer.link.text}
//           </Link>
//           <Button variant={cta.variant}>{cta.text}</Button>
//         </footer>
//       </div>
//     </div>
//   );
// };

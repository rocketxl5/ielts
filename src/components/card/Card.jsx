import { useNavigate } from 'react-router-dom';
import { Button } from '../button/Button';
// import styles from './Card.module.css'
export const Card = ({ header, body, footer, cardWidth }) => {
  const navigate = useNavigate();
  const { cta } = footer;

  return (
    <div
      className="flex-none w-full snap-start shadow-md rounded-2xl bg-slate-50 pb-4"
      style={{ maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full gap-2">
        {/* header */}
        <header className="w-full rounded-t-2xl border-b-2 border-slate-100">
          <img
            className="inline-block w-full h-auto rounded-t-2xl"
            src={header.image.src}
            alt={header.image.alt}
            onClick={() => navigate(header.link)}
          />
          <h2 className="py-2 text-lg sm:text-sm md:text-base lg:text-lg font-semibold tracking-tight leading-snug text-stone-800 text-center bg-slate-50">
            {body.title}
          </h2>
        </header>
        {/* body */}
        <div className="flex-1 flex flex-col justify-start bg-slate-50">
          <p className="px-4 sm:text-sm md:text-base lg:text-lg text-stone-700 text-center">
            {body.text}
          </p>
        </div>
        {/* footer */}
        <footer className="px-4">
          <Button variant={cta.variant}>{cta.text}</Button>
        </footer>
      </div>
    </div>
  );
};

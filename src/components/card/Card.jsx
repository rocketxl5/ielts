import { useNavigate } from 'react-router-dom';
import { Button } from '../button/Button';
// import styles from './Card.module.css'
export const Card = ({ header, body, footer, cardWidth }) => {
  const navigate = useNavigate();
  const { cta } = footer;
  console.log(cta.variant);

  return (
    <div
      className="flex-none w-full snap-start shadow-md rounded-2xl bg-slate-100"
      style={{ maxWidth: cardWidth }}
    >
      <div className="flex flex-col h-full gap-4 py-4">
        <header className="w-full px-4 rounded-t-2xl">
          <img
            className="inline-block w-full h-auto rounded-t-2xl"
            src={header.image.src}
            alt={header.image.alt}
            onClick={() => navigate(header.link)}
          />
        </header>
        <div className="px-6">
          <p>{body.text}</p>
        </div>
        <footer className="px-4">
          <Button variant={cta.variant}>{cta.text}</Button>
        </footer>
      </div>
    </div>
  );
};

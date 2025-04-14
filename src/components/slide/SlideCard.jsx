import { useNavigate } from 'react-router-dom';
import { Button } from '../button/Button';

export const SlideCard = ({ button, caption }) => {
  const {variant, name, url} = button;
  const { title, text, btn } = caption;
    const navigate = useNavigate();
  
    return (
      <div className="absolute top-0 flex justify-center w-full min-h-44 min-w-80 p-4 z-10 rounded">
        <div className="absolute p-4 w-11/12 min-h-44 max-w-md min-w-80 bg-slate-50 opacity-40 z-0"></div>
        <div className="absolute p-4 w-11/12 min-h-44 max-w-md min-w-80 flex flex-col">
          <header className="pb-2 mb-2 border-b border-slate-950">
            <h2 className="font-bold text-xl">{title}</h2>
          </header>
          <p className="text-sm mb-2">{text}</p>
          <div className="mt-auto text-right">
            <Button  variant={variant} name={name} handleClick={() => navigate(url)} >
              {btn}
            </Button>
          </div>
        </div>
      </div>
    );
  };
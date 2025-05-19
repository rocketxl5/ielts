import { Picture } from '../Picture';
import { SlideCard } from './SlideCard';

export const Slide = ({ slide }) => {
  console.log(slide);
  
  const { card, image, sources } = slide;
  

  return (
    <div className="flex-shrink-0 w-full relative transition-opacity duration-300">
      <Picture image={image} sources={sources} />
      <SlideCard card={card} />
    </div>
  );
};

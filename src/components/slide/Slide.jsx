import { Picture } from '../Picture';
import { SlideCard } from './SlideCard';

export const Slide = ({ slide }) => {
  const { image, sources, ...rest } = slide;
console.log(rest);

  return (
    <div className="flex-shrink-0 w-full relative transition-opacity duration-300">
      <Picture image={image} sources={sources} />
      <SlideCard {...rest} />
    </div>
  );
};

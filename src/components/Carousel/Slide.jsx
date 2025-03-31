import { Picture } from '../Picture';
import { SlideCard } from './SlideCard';

export const Slide = ({slide}) => {
  console.log(slide);
  
  const {image, sources, ...rest} = slide;
  
  return (
    <div
      className={`flex-shrink-0 w-full relative transition-opacity duration-300`}
    >
    {/* <div
      className={`flex-shrink-0 w-full relative transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    > */}
      <Picture image={image} sources={sources} />
      <SlideCard {...rest}/>
      {/* {slide.caption && (
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded-lg">
          {slide.caption}
        </div>
      )} */}
    </div>
  );
};

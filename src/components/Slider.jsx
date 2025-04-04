import { useSlider } from '../hook/useSlider';

export const Slider = ({ slideList }) => {
  const { slides } = useSlider(slideList);
console.log(slides);

  

  return (
    <div className="grid grid-flow-col auto-cols-[100%] overflow-x-auto overscroll-contain snap-x snap-mandatory px-6">
      {/* {slides} */}
    </div>
  );
};

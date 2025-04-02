import { Slider } from '../slider/Slider';
import { Arrows } from '../Arrows';
import { Indicators } from '../Indicators';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
import { useSlider } from '../../hooks/useSlider';
import styles from './Carousel.module.css';

export const Carousel = ({ slideList }) => {

  const { currentIndex, slides, sliderRef, slideHandler } =
    useSlider(slideList);
  const { isMobile } = useViewportContext();
  return (
    <section className={styles.carousel}>
      {slides && <Slider ref={sliderRef} slides={slides} />}
      {/* Indicators */}
      {slideList && (
        <Indicators
          count={slideList.length}
          currentIndex={currentIndex}
          slideHandler={slideHandler}
        />
      )}
      {/* Navigation Arrows on wide screen */}
      {!isMobile && (
        <Arrows options={['next', 'previous']} slideHandler={slideHandler} />
      )}
    </section>
  );
};

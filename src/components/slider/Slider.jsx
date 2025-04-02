import styles from './Slider.module.css'
export const Slider = ({slides}) => {
    return (
          <div className={styles.scroller}>
           {slides}
          </div>
      );
};

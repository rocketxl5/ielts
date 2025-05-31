import { CardGrid, Carousel, Page, Scroller } from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const course = translate('course');
  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      {<Scroller {...course} />}
      <Page></Page>
    </div>
  );
};

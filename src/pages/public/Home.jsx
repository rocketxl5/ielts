import { Page } from '../../components/Page';
import { Carousel } from '../../components/carousel/Carousel';
import { Scroller } from '../../components/scroller/Scroller';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const heroSlides = useMergeArrays('hero');
  const cards = useMergeArrays('cards.courses');

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={heroSlides} />}
      <Page title="common.appTitle">{<Scroller cardList={cards} />}</Page>
    </div>
  );
};

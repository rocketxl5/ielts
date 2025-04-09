import { Page } from '../../components/Page';
import { Carousel } from '../../components/carousel/Carousel';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const slides = useMergeArrays('slides');
  const cards = useMergeArrays('courses');

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} variant="hero" />}
      <Page title="common.appTitle">
        {
          // <Carousel cardList={cards} variant='scroller' />
        }
      </Page>
    </div>
  );
};

import { Page } from '../../components/Page';
import { Carousel } from '../../components/carousel/Carousel';
import { Scroller } from '../../components/scroller/Scroller';
import { useMergeArrays } from '../../hooks/useMergeArrays';

export const Home = () => {
  const heroSlides = useMergeArrays('hero');
  const courses = useMergeArrays('cards.courses');
  console.log(courses);

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={heroSlides} />}
      <Page title="common.appTitle">{<Scroller cardList={courses} />}</Page>
    </div>
  );
};

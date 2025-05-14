import { CardGrid, Carousel, Page, Scroller } from '@components';

// import { useTranslationContext } from '@contexts';

export const Home = () => {
  // const { translate } = useTranslationContext();
  // const slides = translate('hero');
  // const courses = translate('cards.courses');
  return (
    <div className="w-full">
      {/* Load Carousel */}
      {/* {<Carousel slideList={slides} />}
      {<Scroller cardList={courses} />} */}
      <Page></Page>
    </div>
  );
};

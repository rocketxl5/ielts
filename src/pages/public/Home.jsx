import { CardGrid, Carousel, Page, Scroller } from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const course = translate('scroller.course');
  // console.log(translate('scroller.course'));
  // console.log(translate('scroller.course.cards.grammar_basics.footer.link'));
  // console.log(course);

  // const { cards, type } = course;
  // const { type } = appData;

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      {<Scroller cardType={course.type} cardList={course.cards} />}
      <Page></Page>
    </div>
  );
};

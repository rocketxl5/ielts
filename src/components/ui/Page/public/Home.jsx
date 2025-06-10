import { CardGrid, Carousel, PageWrapper, Scroller, Card } from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const courses = translate('course');
  const mocktests = translate('mocktest');
  const teachers = translate('teachers');
  console.log(teachers);

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      {<Scroller {...courses} />}
      {<Scroller {...mocktests} />}
      <PageWrapper hasTitle={false}>
        <Card type={'teacher'} />
      </PageWrapper>
    </div>
  );
};

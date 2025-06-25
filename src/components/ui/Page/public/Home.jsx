import {
  Card,
  Grid,
  Carousel,
  PageWrapper,
  Section,
  Scroller,
  Feature,
} from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const courses = translate('course');
  const mocktests = translate('mocktest');
  const teachers = translate('feature.teacher');
  console.log(mocktests);

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      <PageWrapper hasTitle={false}>
        {<Scroller {...courses} />}
        <Section.Page title={mocktests.title}>
          <Grid.ResponsiveRow>
            {mocktests.cards.map((card, i) => (
              <Card.Mocktest key={i} card={card} />
            ))}
          </Grid.ResponsiveRow>
        </Section.Page>
        <Section.Feature title={teachers.title}>
          <Feature {...teachers} />
        </Section.Feature>
      </PageWrapper>
    </div>
  );
};

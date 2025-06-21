import {
  Card,
  Grid,
  Carousel,
  PageWrapper,
  Section,
  Scroller,
  TeachersSection,
} from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const courses = translate('course');
  const mocktests = translate('mocktest');
  const teachers = translate('teachers');

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      {<Scroller {...courses} />}
      <PageWrapper hasTitle={false}>
        <Section.Page title={mocktests.title}>
          <Grid.ResponsiveRow>
            {mocktests.cards.map((card, i) => (
              <Card.Mocktest key={i} card={card} />
            ))}
          </Grid.ResponsiveRow>
        </Section.Page>
        {/* <Section.Page title={teachers.title}>
          <Grid.Column>
            {teachers.cards.map((card, i) => (
              <Card.Teacher key={i} card={card} />
            ))}
          </Grid.Column>
        </Section.Page> */}
        <TeachersSection />
      </PageWrapper>
    </div>
  );
};

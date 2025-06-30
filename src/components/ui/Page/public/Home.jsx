import {
  Card,
  Grid,
  Hero,
  PageWrapper,
  Section,
  Scroller,
  Feature,
} from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slides');
  const courses = translate('courses.cards');
  const mocktests = translate('mocktests.cards');
  const teachers = translate('teachers.cards');
  console.log(teachers.feature);

  return (
    <div className="w-full">
      {/* Load Hero */}
      <Hero slideList={slides} />
      <PageWrapper hasTitle={false}>
        {/* Load Scroller with courses cards */}
        <Section.Page title={courses.title}>
          <Scroller cards={courses.cards} type={courses.type} />
        </Section.Page>
        {/* Load Grid layout with mocktests cards */}
        <Section.Page title={mocktests.title}>
          <Grid.ResponsiveRow>
            {mocktests.cards.map((card, i) => (
              <Card.Mocktest key={i} card={card} />
            ))}
          </Grid.ResponsiveRow>
        </Section.Page>
        {/* Load Teachers feature with courses cards */}
        <Section.Feature title={teachers.title} variant="main">
          <Feature.Teachers feature={teachers.feature} cards={teachers.cards} />
        </Section.Feature>
      </PageWrapper>
    </div>
  );
};

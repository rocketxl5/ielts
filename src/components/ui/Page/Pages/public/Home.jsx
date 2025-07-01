import { Card, Grid, Hero, Section, Scroller, Feature } from '@components';
import { Page } from '@pages';
import { useTeacherContext, useTranslationContext } from '@contexts';

const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slides');
  const courses = translate('courses.cards');
  const mocktests = translate('mocktests.cards');

  const { cards, feature, title } = useTeacherContext();
  return (
    <div className="w-full">
      {/* Load Hero */}
      <Hero slideList={slides} />
      <Page hasTitle={false} layout="wide">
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
        <Section.Feature title={title} variant="main">
          <Feature.Teachers feature={feature} cards={cards} />
        </Section.Feature>
      </Page>
    </div>
  );
};

export default Home

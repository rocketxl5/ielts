import { Card, Grid, Hero, Section, Scroller, Feature } from '@components';
import { Page } from '@pages';
import { useProfileContext, useTranslationContext } from '@contexts';

const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slides');
  const { courses, mocktests, teachers } = useProfileContext();

  return (
    <div className="w-full">
      {/* Load Hero */}
      <Hero slideList={slides} />
      <Page hasTitle={false} layout="wide">
        {/* Load Scroller with courses cards */}
        <Section.Page title={courses.feature.title}>
          <Scroller
            cards={courses.feature.cards}
            cardType={courses.feature.cardType}
          />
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
          <Feature.Teachers />
        </Section.Feature>
      </Page>
    </div>
  );
};

export default Home

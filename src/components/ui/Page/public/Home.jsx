import {
  Card,
  Grid,
  Carousel,
  PageWrapper,
  Section,
  Scroller,
} from '@components';
import { useTranslationContext } from '@contexts';

export const Home = () => {
  const { translate } = useTranslationContext();
  const slides = translate('hero.slide');
  const courses = translate('course');
  const mocktests = translate('mocktest');
  const teachers = translate('teachers');
  const { title, cards } = teachers;

  return (
    <div className="w-full">
      {/* Load Carousel */}
      {<Carousel slideList={slides} />}
      {<Scroller {...courses} />}
      {<Scroller {...mocktests} />}
      <PageWrapper hasTitle={false}>
        <Section.Page title={title}>
          <Grid.Column>
            {cards.map((card, i) => (
              <Card.Teacher key={i} card={card} />
            ))}
          </Grid.Column>
        </Section.Page>
      </PageWrapper>
    </div>
  );
};

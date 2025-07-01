import { Card, Grid, PageWrapper } from '@components';
import { useTeacherContext } from '@contexts';

export const Teachers = () => {
  const { cards } = useTeacherContext();
  return (
    <PageWrapper>
      <Grid.Column>
        {cards.map((card, i) => (
          <Card.Teacher key={i} {...card} />
        ))}
      </Grid.Column>
    </PageWrapper>
  );
};

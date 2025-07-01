import { Card, Grid } from '@components';
import { Page } from '@pages';
import { useTeacherContext } from '@contexts';

const Teachers = () => {
  const { cards } = useTeacherContext();
  console.log(cards);
  
  return (
    <Page hasTitle={false}>
      <Grid.Column>
        {cards.map((card, i) => (
          <Card.Teacher key={i} {...card} />
        ))}
      </Grid.Column>
    </Page>
  );
};

export default Teachers

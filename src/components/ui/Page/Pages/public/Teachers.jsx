import { Card, Grid } from '@components';
import { Page } from '@pages';
import { useProfileContext } from '@contexts';

const Teachers = () => {
  const { teachers } = useProfileContext();

  return (
    <Page hasTitle={false}>
      <Grid.Column>
        {teachers.cards.map((card, i) => (
          <Card.Teacher key={i} {...card} />
        ))}
      </Grid.Column>
    </Page>
  );
};

export default Teachers

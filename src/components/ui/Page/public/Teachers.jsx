import { useLocation } from 'react-router-dom';
import { Card, Grid, PageWrapper } from '@components';
import { useTranslationContext } from '@contexts';

export const Teachers = () => {
  const location = useLocation();
  const { data } = location.state || {};
  return (
    <PageWrapper>
      <Grid.Column>
        {data && data.map((item, i) => <Card.Teacher key={i} {...item} />)}
      </Grid.Column>
    </PageWrapper>
  );
};

import { useLocation } from 'react-router-dom';
import { Card, Grid, PageWrapper } from '@components';
import { useTranslationContext } from '@contexts';

export const Teachers = () => {
  const location = useLocation();
  const { data } = location.state || {};
  console.log(data);

  return (
    <PageWrapper>
      <Grid.Column>
        {data && data.map((item, i) => <Card.Flex key={i} {...item} />)}
      </Grid.Column>
      ;
    </PageWrapper>
  );
};

import { useLocation } from 'react-router-dom';
import { Page } from '../../components/Page';
import { Title } from '../../components/title/Title';

export const Teachers = () => {
  const location = useLocation();
  const { title } = location.state || {};

  return (
    <Page>
      <Title variant="page">{title}</Title>
    </Page>
  );
};

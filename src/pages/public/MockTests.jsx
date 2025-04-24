import { useLocation } from 'react-router-dom';
import { Page } from '../../components/Page';
import { Title } from '../../components/title/Title';

export const MockTests = () => {
  const location = useLocation();
  const { title } = location.state || {};
  console.log(location.state);

  return (
    <Page>
      <Title variant="page">{title}</Title>
    </Page>
  );
};

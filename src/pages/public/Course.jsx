import { useLocation } from 'react-router-dom';
import { Page } from '../../components/Page';
import { Title } from '../../components/title/Title';

export const Course = () => {
  const location = useLocation();
  const { title } = location.state || {};
  console.log(title);

  return (
    <Page>
      <Title variant="page">{title}</Title>
    </Page>
  );
};

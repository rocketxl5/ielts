import { useParams } from 'react-router-dom';
import { Page } from '../../components/Page';
import { Title } from '../../components/Title';

export const MockTest = () => {
  const route = useParams();
  const name = route.name.split('-');
  return (
    <Page>
      <Title>
        {name.map(
          (str) => `${str.charAt(0).toUpperCase() + str.substring(1)} `
        )}
      </Title>
    </Page>
  );
};
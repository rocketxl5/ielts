import { useParams } from 'react-router-dom';
import { Form, PageWrapper } from '@components';
import { useTranslationContext } from '@contexts';

export const AuthForm = () => {
  const { type } = useParams();
  const { translate } = useTranslationContext();
  console.log(type);
  
  const form = translate(`${type}.form`);

  return <PageWrapper asTitle={false}>{<Form.Auth {...form} />}</PageWrapper>;
};

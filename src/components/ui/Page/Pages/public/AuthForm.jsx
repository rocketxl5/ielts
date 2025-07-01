import { useParams } from 'react-router-dom';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { Form } from '@components';
import { Page } from '@pages';
import { CaptchaProvider } from '@helpers';
import { useTranslationContext } from '@contexts';

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

const AuthForm = () => {
  const { type } = useParams();
  const { translate } = useTranslationContext();
  const form = translate(`${type}.form`);

  return (
    <Page asTitle={false}>
      <CaptchaProvider>
        <Form.Auth {...form} />
      </CaptchaProvider>
    </Page>
  );
};

export default AuthForm

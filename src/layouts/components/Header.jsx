import { Logo } from '@components';
import { Navbar } from '@layouts';
import {
  useAuthContext,
  // useTranslationContext,
  useViewportContext,
} from '@contexts';
import image from '../../assets/images/logo.png';

export const Header = () => {
  const { auth } = useAuthContext(); // Get auth from auth context
  // const { translate } = useTranslationContext(); // Get translate from translation context
  const { isMobile } = useViewportContext(); // Get isMobile from viewport context

  return (
    <header className="flex items-stretch w-full min-h-14 bg-slate-800">
      <div className="flex items-center w-full lg:mx-1">
        <Logo logo={image} />
        {/* <Logo logo={image} title={translate('common.app.title')} /> */}
        <Navbar auth={auth} isMobile={isMobile} />
      </div>
    </header>
  );
};

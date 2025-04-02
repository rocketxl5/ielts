import { Logo } from '../../components/Logo';
import { Navbar } from './Navbar';
import { useAuthContext } from '../../contexts/hooks/useAuthContext';
import { useViewportContext } from '../../contexts/hooks/useViewportContext';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext';
import image from '../../assets/images/logo.png';

export const Header = () => {
  const { auth } = useAuthContext(); // Get auth from auth context
  const { translate } = useTranslationContext(); // Get translate from translation context
  const { isMobile } = useViewportContext(); // Get isMobile from viewport context

  return (
    <header className="flex items-stretch w-full min-h-12 xl:min-h-14 bg-slate-800">
      <div className="flex items-center w-full pl-2.5">
        <Logo logo={image} title={translate('common.appTitle')} />
        <Navbar auth={auth} isMobile={isMobile} translate={translate} />
      </div>
    </header>
  );
};

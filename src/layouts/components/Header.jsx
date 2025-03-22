import { Logo } from '../../components/Logo';
// import { Navbar } from './Navbar';
import image from '../../assets/images/logo.png';
import { useTranslationContext } from '../../contexts/hooks/useTranslationContext'
export const Header = () => {
  const { translate } = useTranslationContext();

  return (
    <header className="flex items-stretch w-full min-h-12 bg-slate-800">
      <div className="flex items-center w-full pl-2.5">
        <Logo logo={image} title={translate('common.appTitle')}/>
        {/* <Navbar /> */}
      </div>
    </header>
  );
};

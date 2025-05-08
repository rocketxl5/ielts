import { Outlet } from 'react-router-dom';
import { Header } from './components/Header';
// import { Footer } from './components/Footer';
// import { useTranslationContext } from '../contexts/translation/useTranslationContext';
export const PublicLayout = () => {
  // const { translate } = useTranslationContext();
  // const footer = translate('footer');

  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Outlet />
      {/* <Footer sections={footer} /> */}
    </div>
  );
};
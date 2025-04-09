import { Outlet } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useMergeArrays } from '../hooks/useMergeArrays';

export const PublicLayout = () => {
  const footerSections = useMergeArrays('footer');

  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Outlet />
      <Footer sections={footerSections} />
    </div>
  );
};
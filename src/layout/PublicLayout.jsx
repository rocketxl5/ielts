import { Outlet } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Carousel } from '../components/carousel/Carousel';

export const PublicLayout = () => {
  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};
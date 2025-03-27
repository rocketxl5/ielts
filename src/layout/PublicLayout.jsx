import { Outlet } from 'react-router-dom';
import { Header } from './components/Header';

export const PublicLayout = () => {
  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Outlet />
    </div>
  );
};
import { Outlet } from 'react-router-dom';
import { Header } from '@components';
import { useRouteVisibility } from '@hooks';

export const AuthLayout = () => {
  const { showHeader } = useRouteVisibility({
    hideHeaderOn: ['/signin', '/signup'],
  });

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      {showHeader && <Header />}
      <div className="w-full max-w-md p-6 bg-white rounded shadow">
        <Outlet />
      </div>
    </main>
  );
};

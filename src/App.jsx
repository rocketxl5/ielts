import { Route, Routes, Navigate } from 'react-router-dom';
// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { RootLayout } from './layouts/RootLayout';
// Routes
import { AuthRoutes } from './routes/AuthRoutes';
import { PublicRoutes } from './routes/PublicRoutes';
// Pages
import { Home } from './pages/public/Home';
import { Login } from './pages/public/Login';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route element={<PublicRoutes />}>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
          </Route>
        </Route>
      </Route>
      <Route element={<AuthRoutes />}></Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

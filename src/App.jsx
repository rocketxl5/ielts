import { Route, Routes, Navigate } from 'react-router-dom';
// Routes
import { AuthRoutes, PublicRoutes } from '@routes';
// Layouts
import { RootLayout, PublicLayout, AuthLayout } from '@components';
// Pages
import { Page } from '@pages';
// Styles
import './styles/index.css';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route element={<PublicRoutes />}>
          <Route element={<PublicLayout />}>
            <Route index element={<Page.Home />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route path="about" element={<Page.About />} />
            <Route path="contact" element={<Page.Contact />} />
            <Route path="cart" element={<Page.Cart />} />
            <Route path="courses" element={<Page.Courses />} />
            <Route path="courses/:name" element={<Page.Course />} />
            <Route path="mocktests" element={<Page.MockTests />} />
            <Route path="mocktests/:name" element={<Page.MockTest />} />
            <Route path=":type" element={<Page.AuthForm />} />
            <Route path="teachers" element={<Page.Teachers />} />
            <Route path="teachers/:name" element={<Page.Teacher />} />
            <Route path="careers" element={<Page.Career />} />
            <Route path="terms" element={<Page.Terms />} />
            <Route path="privacy" element={<Page.Privacy />} />
            <Route path="faq" element={<Page.FAQ />} />
            <Route path="sitemap" element={<Page.SiteMap />} />
          </Route>
        </Route>
      </Route>
      <Route element={<AuthRoutes />}>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Navigate to="/me" replace />} />
          <Route path="me" element={<Page.DashBoard />}>
            {/* Auth Pages */}
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Page.NotFound />} />
    </Routes>
  );
}

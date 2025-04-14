import { Route, Routes, Navigate } from 'react-router-dom';
// Layouts
import { AuthLayout } from './layouts/AuthLayout';
import { PublicLayout } from './layouts/PublicLayout';
import { RootLayout } from './layouts/RootLayout';
// Routes
import { AuthRoutes } from './routes/AuthRoutes';
import { PublicRoutes } from './routes/PublicRoutes';
// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Careers } from './pages/public/Careers';
import { Cart } from './pages/public/Cart';
import { Contact } from './pages/public/Contact';
import { Course } from './pages/public/Course';
import { Courses } from './pages/public/Courses';
import { FAQ } from './pages/public/FAQ';
import { MockTest } from './pages/public/MockTest';
import { MockTests } from './pages/public/Mocktests';
import { NotFound } from './pages/public/NotFound';
import { Privacy } from './pages/public/Privacy';
import { Signin } from './pages/public/Signin';
import { Signup } from './pages/public/Signup';
import { SiteMap } from './pages/public/SiteMap';
import { Teacher } from './pages/public/Teacher';
import { Teachers } from './pages/public/Teachers';
import { Terms } from './pages/public/Terms';
// Auth Pages
import { Dashboard } from './pages/private/DashBoard';

// Styles
import './styles/index.css';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route element={<PublicRoutes />}>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="signin" element={<Signin />} />
            <Route path="signup" element={<Signup />} />
            <Route path="cart" element={<Cart />} />
            <Route path="courses" element={<Courses />} />
            <Route path="courses/:name" element={<Course />} />
            <Route path="mocktests" element={<MockTests />} />
            <Route path="mocktests/:name" element={<MockTest />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="teachers/:name" element={<Teacher />} />
            <Route path="careers" element={<Careers />} />
            <Route path="terms" element={<Terms />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="sitemap" element={<SiteMap />} />
          </Route>
        </Route>
      </Route>
      <Route element={<AuthRoutes />}>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Navigate to="/me" replace />} />
          <Route path="me" element={<Dashboard />}>
            {/* Auth Pages */}
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

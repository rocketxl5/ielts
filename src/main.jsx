import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';

// Providers
import {
  AuthProvider,
  IconProvider,
  MenuProvider,
  ProfileProvider,
  ViewportProvider,
  TranslationProvider,
} from '@contexts';
// App component
import { App } from './App';

const router = createBrowserRouter(
  createRoutesFromElements(<Route path="/*" element={<App />} />)
);

const root = ReactDOM.createRoot(document.getElementById('root'));

const app = (
  <AuthProvider>
    <MenuProvider>
      <ViewportProvider>
        <TranslationProvider>
          <ProfileProvider>
            <IconProvider>
              <RouterProvider router={router} />
            </IconProvider>
          </ProfileProvider>
        </TranslationProvider>
      </ViewportProvider>
    </MenuProvider>
  </AuthProvider>
);

// Check environment based on `VITE_ENV` or `import.meta.env.MODE`
if (import.meta.env.VITE_APP_ENV === 'development') {
  root.render(<StrictMode>{app}</StrictMode>);
} else {
  root.render(app);
}

import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';

// Providers
import { AuthProvider } from './contexts/auth/AuthProvider';
import { CustomIconProvider } from './contexts/icon/CustomIconProvider';
import { MenuProvider } from './contexts/menu/MenuProvider';
import { ViewportProvider } from './contexts/viewport/ViewportProvider';
import { TranslationProvider } from './contexts/translation/TranslationProvider';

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
          <CustomIconProvider>
            <RouterProvider router={router} />
          </CustomIconProvider>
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

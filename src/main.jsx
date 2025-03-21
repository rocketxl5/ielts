import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';

// Providers
import { AuthProvider } from './contexts/AuthProvider';
import { MenuProvider } from './contexts/MenuProvider';
import { ViewportProvider } from './contexts/ViewportProvider';
import { TranslationProvider } from './contexts/TranslationProvider';

// App component
import { App } from './App';

const router = createBrowserRouter(
  createRoutesFromElements(<Route path="/*" element={<App />} />)
);

const root = ReactDOM.createRoot(document.getElementById('root'))

const app = (
    <AuthProvider>
      <MenuProvider>
        <ViewportProvider>
          <TranslationProvider>
          <RouterProvider router={router} />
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

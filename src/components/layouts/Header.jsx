import { Logo, Navbar } from '@components';
import {
  useAuthContext,
  useViewportContext,
} from '@contexts';
import image from '../../assets/images/logo.png';

export const Header = () => {
  const { auth } = useAuthContext(); // Get auth from auth context
  const { isLargeViewport } = useViewportContext(); // Get isLargeViewport from viewport context

  return (
    <header className="flex items-stretch w-full min-h-14 bg-slate-800">
      <div className="flex items-center w-full lg:mx-1">
        <Logo
          logo={image}
          className={'flex items-center min-w-12 max-w-32 mr-auto ml-2.5'}
        />
        <Navbar auth={auth} isLargeViewport={isLargeViewport} />
      </div>
    </header>
  );
};

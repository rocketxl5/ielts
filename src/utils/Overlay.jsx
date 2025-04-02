import { useEffect } from 'react';
import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const Overlay = () => {
    const { isOpenMenu } = useMenuContext();
    useEffect(() => console.log('menu open'), [isOpenMenu]);
    return (
      <div
        className={`fixed top-12 right-0 h-full bg-slate-100 transition-opacity duration-300 ease-in-out 
    ${
      isOpenMenu ? 'block w-full opacity-40 z-10' : 'hidden w-0 opacity-0 z-0'
    }`}
      ></div>
    );
};
 
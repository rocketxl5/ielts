import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const Overlay = () => {
  const { isOpenMenu } = useMenuContext();
  return (
    <div
      className={`fixed top-14 right-0 h-full bg-slate-100
    ${
      isOpenMenu ? 'block w-full opacity-40 z-10' : 'hidden w-0 opacity-0 z-0'
    }`}
    ></div>
  );
};

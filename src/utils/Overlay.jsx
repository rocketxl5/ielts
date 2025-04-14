import { useMenuContext } from '../contexts/menu/useMenuContext';

export const Overlay = (props) => {
  const { variant, side = 'left', width = 0, className = '' } = props;
  const position = side === 'left' ? { left: 0 } : { right: 0 };
  const { isOpenMenu } = useMenuContext();
  return (
    <>
      {variant === 'menu' ? (
        <div
          className={`fixed top-14 right-0 h-full bg-slate-100
        ${
          isOpenMenu
            ? 'block w-full opacity-40 z-10'
            : 'hidden w-0 opacity-0 z-0'
        }`}
        ></div>
      ) : variant === 'scroller' ? (
        <div
          className={`pointer-events-none absolute top-0 bottom-0 z-20 bg-white ${className}`}
          style={{
            width: `${width}px`,
            ...position,
          }}
        />
      ) : (
        ''
      )}
    </>
  );
};

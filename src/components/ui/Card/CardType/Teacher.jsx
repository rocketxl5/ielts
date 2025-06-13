import { Link } from 'react-router-dom';
import { Button, PreloadImage, LinkBtn, Title } from '@components';
import { appData } from '@data';

const Teacher = ({ card, isScrollable = false }) => {
  const wrapperClasses = [
    'w-full',
    'shadow-md',
    'rounded-2xl',
    'bg-slate-50',
    'pb-4',
  ];
  // const { link } = footer;
  console.log(appData.flags);

  return (
    <div className="rounded-2xl shadow-md p-4 bg-slate-50 w-full flex flex-col gap-4"></div>
  );
};

export default Teacher;

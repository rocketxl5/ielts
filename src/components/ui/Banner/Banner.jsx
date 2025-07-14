import { Button } from '@components';
const bgColor = {
  blend: 'bg-gradient-to-r from-sky-400 to-sky-700 text-slate-50',
  blue: 'bg-gradient-to-r from-sky-500 to-blue-100 text-slate-50',
  orange: 'bg-gradient-to-r from-orange-500 to-orange-100 text-slate-50',
  transition:
    'bg-[linear-gradient(to_right,_#3b82f6_0%,_#3b82f6_33%,_#6366f1_100%)] h-48 w-full',
};

const gridType = {
  split: "grid md:grid-cols-2 gap-8 items-center",
  column: ""
}
export const Banner = ({children, layout, variant}) => {
  console.log(gridType[layout]);
  
  return (
    <div className={`w-full rounded-lg p-8 mb-12 ${bgColor[variant]}`}>
      <div className={`${gridType[layout]}`}>
      {children}
      </div>
    </div>
  );
};
 
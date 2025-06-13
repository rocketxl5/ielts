import React from 'react';

const Row = ({ children }) => (
  <div className="flex flex-wrap gap-4 justify-start items-stretch">
    {React.Children.map(children, (child, i) => (
      <div key={i} className="min-w-[75%] md:min-w-0">
        {child}
      </div>
    ))}
  </div>
);

export default Row;

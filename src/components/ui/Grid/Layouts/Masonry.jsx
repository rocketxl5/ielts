import React from 'react';

const Masonry = ({ children }) => (
  <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
    {React.Children.map(children, (child, index) => (
      <div key={index} className="break-inside-avoid mb-4">
        {child}
      </div>
    ))}
  </div>
);

export default Masonry;

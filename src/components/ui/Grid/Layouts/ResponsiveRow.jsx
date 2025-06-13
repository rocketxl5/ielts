import React from 'react';

const ResponsiveRow = ({ children }) => (
  <div className="flex flex-col md:flex-row gap-4">
    {React.Children.map(children, (child, i) => (
      <div key={i} className="w-full md:w-auto">{child}</div>
    ))}
  </div>
);

export default ResponsiveRow;
import React from 'react';

const Grid4 = ({ children }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {React.Children.map(children, (child, index) => (
      <div key={index}>{child}</div>
    ))}
  </div>
);

export default Grid4;

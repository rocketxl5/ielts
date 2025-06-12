import React from 'react';

const Split = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 items-start">
    {React.Children.map(children, (child, index) => (
      <div key={index}>{child}</div>
    ))}
  </div>
);

export default Split;

import React from 'react';

const Column = ({ children }) => (
  <div className="flex flex-col gap-4">
    {React.Children.map(children, (child, index) => (
      <div key={index}>{child}</div>
    ))}
  </div>
);

export default Column;

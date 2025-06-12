import React from 'react';

const Row = ({ children }) => (
  <div className="flex flex-wrap gap-4 justify-start items-stretch">
    {React.Children.map(children, (child, index) => (
      <div key={index}>{child}</div>
    ))}
  </div>
);

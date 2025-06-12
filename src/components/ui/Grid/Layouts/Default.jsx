import React from 'react';

const Default = ({ children }) => (
  <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
    {React.Children.map(children, (child, index) => (
      <div key={index}>{child}</div>
    ))}
  </div>
);

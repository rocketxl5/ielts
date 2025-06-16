import React from 'react';

const Column = ({ children }) => (
  <div className="flex flex-col gap-4">
    {React.Children.map(children, (child, i) =>
      React.isValidElement(child)
        ? React.cloneElement(child, { key: i })
        : child
    )}
  </div>
);

export default Column;

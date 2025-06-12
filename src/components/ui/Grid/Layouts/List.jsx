import React from 'react';

const List = ({ children }) => (
  <ul className="flex flex-col divide-y divide-gray-200">
    {React.Children.map(children, (child, index) => (
      <li key={index} className="py-4">
        {child}
      </li>
    ))}
  </ul>
);

export default List;

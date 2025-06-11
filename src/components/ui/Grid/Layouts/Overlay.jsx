// components/Card/layouts/Overlay.jsx
const Overlay = ({ children }) => (
  <div className="relative w-full h-full">
    {React.Children.map(children, (child, index) => (
      <div key={index} className="absolute inset-0">
        {child}
      </div>
    ))}
  </div>
);

export default Overlay;

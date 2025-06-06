export const Label = ({ children, name, className = '', required = false }) => {
  return (
    <label
      htmlFor={name}
      className={`block text-sm font-medium text-gray-700 ${className}`}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
};

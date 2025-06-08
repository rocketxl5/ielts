export const Label = ({ htmlFor, required, label, hasError }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`block mb-2 text-sm font-medium ${
        hasError ? 'text-red-600' : 'text-gray-700'
      }`}
    >
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
};

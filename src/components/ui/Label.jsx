export const Label = ({ htmlFor, label, hasError }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`block mb-2 text-sm font-medium ${
        hasError ? 'text-red-600' : 'text-gray-700'
      }`}
    >
      {label}
    </label>
  );
};

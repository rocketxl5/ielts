export const Title = ({ title, variant }) => {
  return (
    <>
      {variant === 'page' ? (
        // page title
        <h1 className="text-center text-2xl font-light p-4">{title}</h1>
      ) : (
        // section title
        <h2 className="border-b pb-2 mb-4 text-2xl font-semibold">{title}</h2>
      )}
    </>
  );
};

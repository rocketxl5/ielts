export const Title = ({ children, variant }) => {
  return (
    <>
      {variant === 'page' ? (
        // page title
        <h1 className="p-4 mb-6 text-center text-2xl font-semibold border-b">
          {children}
        </h1>
      ) : (
        // section title
        <h2 className="border-b pb-2 mb-4 text-xl">{children}</h2>
      )}
    </>
  );
};

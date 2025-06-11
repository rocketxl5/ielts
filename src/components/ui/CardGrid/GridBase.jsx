export const GridBase = ({ children, className = '' }) => (
  <div className={`grid gap-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))] px-4 ${className}`}>
    {children}
  </div>
);

export const Anchor = ({ label, href, title, className }) => (
  <a href={`mailto:${href}`} className={className} title={title}>
    {label}
  </a>
);

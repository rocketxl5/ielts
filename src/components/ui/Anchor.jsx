export const Anchor = ({label, href, title, className}) => {
  return  <a
        href={`mailto:${href}`}
        className={className}
        title={title}
      >
        {label}
      </a>
};

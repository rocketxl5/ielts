export const Picture = ({ sources, image }) => {
  const { position, src, alt } = image;
  return (
    <picture className="relative h-full">
      {sources.map((source, i) => {
        return (
          <source
            key={i}
            type={source.type}
            media={source.media}
            srcSet={source.srcset}
          />
        );
      })}
      <img
        className={`w-full h-full object-cover ${
          position === 'left'
            ? 'object-[80%_center]'
            : position === 'right'
            ? 'object-[40%_center]'
            : 'object-center'
        }`}
        src={src}
        alt={alt}
      />
    </picture>
  );
};

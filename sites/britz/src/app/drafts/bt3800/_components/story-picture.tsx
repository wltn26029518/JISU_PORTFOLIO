type StoryPictureProps = {
  src: string;
  still?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low";
};

/** A picture that may move, with a still version for reduced motion. */
export function StoryPicture({ src, still, alt, ...img }: StoryPictureProps) {
  return (
    <picture>
      {still && (
        <source srcSet={still} media="(prefers-reduced-motion: reduce)" />
      )}
      <img src={src} alt={alt} draggable={false} decoding="async" {...img} />
    </picture>
  );
}

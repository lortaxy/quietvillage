import { toThumbnailUrl } from '../../utils/images.js';

/** Lazy-loaded image that falls back to the smaller WordPress thumbnail if the original is missing. */
export default function Img({ src, alt = '', priority = false, ...props }) {
  const handleError = (event) => {
    const image = event.currentTarget;
    if (image.dataset.fallbackUsed) return;
    image.dataset.fallbackUsed = 'true';
    image.src = toThumbnailUrl(src);
  };

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onError={handleError}
      {...props}
    />
  );
}

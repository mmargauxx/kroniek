export default function ResponsiveImage({
  image,
  sizes,
  className = '',
  eager = false,
}) {
  if (!image) return null;

  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'sync' : 'async'}
      style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
      className={className}
    />
  );
}

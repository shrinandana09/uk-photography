import { Camera, Film } from 'lucide-react';

const FRAME_CLASSES = {
  landscape: 'photo-frame photo-frame-landscape',
  portrait: 'photo-frame photo-frame-portrait',
  square: 'photo-frame photo-frame-square',
  editorial: 'photo-frame photo-frame-editorial',
};

/**
 * Reusable studio photography frame supporting landscape, portrait, square, and editorial layouts.
 * Renders neutral placeholders until verified original UK Photography images are supplied.
 */
export default function PhotoFrame({
  variant = 'landscape',
  surface = 'light',
  src = null,
  alt = 'UK Photography original photograph placeholder',
  title = 'Original Studio Frame',
  subtitle = 'Reserved for verified UK Photography archive image',
  caption = '',
  mediaType = 'photo',
  priority = false,
  width,
  height,
  imgClassName = 'object-center',
  className = '',
}) {
  const isDark = surface === 'dark';
  const baseFrameClass =
    variant === 'editorial' && isDark
      ? 'photo-frame photo-frame-editorial-dark'
      : FRAME_CLASSES[variant] ?? FRAME_CLASSES.landscape;

  const surfaceModifier = isDark && variant !== 'editorial' ? 'photo-frame-dark' : '';
  const Icon = mediaType === 'film' ? Film : Camera;

  return (
    <figure className={`m-0 ${className}`.trim()}>
      <div
        className={`${baseFrameClass} ${surfaceModifier}`.trim()}
        role={src ? undefined : 'img'}
        aria-label={src ? undefined : alt}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            className={`h-full w-full rounded-[2px] object-cover ${imgClassName}`.trim()}
          />
        ) : (
          <div className="photo-frame-placeholder">
            <Icon
              size={24}
              className={isDark ? 'text-[#C6A15B]' : 'text-[#651D32]'}
              aria-hidden="true"
            />
            <span
              className={`font-[family-name:var(--font-heading)] text-lg font-semibold ${
                isDark ? 'text-[#F7F3EB]' : 'text-[#101010]'
              }`}
            >
              {title}
            </span>
            {subtitle && (
              <span
                className={`max-w-xs text-xs leading-relaxed ${
                  isDark ? 'text-[#b9b1a6]' : 'text-[#77716A]'
                }`}
              >
                {subtitle}
              </span>
            )}
          </div>
        )}
      </div>

      {caption && (
        <figcaption
          className={`mt-2.5 text-xs tracking-[0.06em] ${
            isDark ? 'text-[#b9b1a6]' : 'text-[#77716A]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

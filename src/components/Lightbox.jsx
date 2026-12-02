import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Accessible photograph lightbox supporting keyboard navigation, backdrop close, and body scroll lock.
 */
export default function Lightbox({ images, currentIndex, onClose, onNavigate }) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef(null);
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const activeImage = isOpen ? images[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        onNavigate((currentIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt || 'Photograph preview'}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close photograph lightbox"
            className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#101010]/90 text-[#F7F3EB] transition-colors hover:border-[#C6A15B] hover:bg-[#651D32] hover:text-[#F7F3EB] sm:top-6 sm:right-6"
          >
            <X size={20} aria-hidden="true" />
          </button>

          {/* Desktop/Tablet Previous Control */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex - 1 + images.length) % images.length);
              }}
              aria-label="Previous photograph"
              className="hidden sm:inline-flex absolute top-1/2 left-6 z-10 h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/45 bg-[#101010]/85 text-[#F7F3EB] transition-colors hover:border-[#C6A15B] hover:bg-[#651D32]"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}

          {/* Active Photograph Container */}
          <motion.div
            key={activeImage.id}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-5xl flex-col items-center sm:px-16"
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              className="max-h-[70vh] w-auto max-w-full rounded-sm border border-[#C6A15B]/35 object-contain shadow-2xl sm:max-h-[76vh]"
            />

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
              {activeImage.categoryName && (
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">
                  {activeImage.categoryName}
                </span>
              )}
              <span className="text-xs text-[#b9b1a6]">{activeImage.alt}</span>
              <span className="text-xs tracking-widest text-[#b9b1a6]">
                {currentIndex + 1} / {images.length}
              </span>
            </div>

            {/* Touch-friendly Mobile Controls */}
            {images.length > 1 && (
              <div className="mt-4 flex items-center gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#101010]/90 text-[#F7F3EB] transition-colors hover:border-[#C6A15B] hover:bg-[#651D32]"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((currentIndex + 1) % images.length)}
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#101010]/90 text-[#F7F3EB] transition-colors hover:border-[#C6A15B] hover:bg-[#651D32]"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>

          {/* Desktop/Tablet Next Control */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex + 1) % images.length);
              }}
              aria-label="Next photograph"
              className="hidden sm:inline-flex absolute top-1/2 right-6 z-10 h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/45 bg-[#101010]/85 text-[#F7F3EB] transition-colors hover:border-[#C6A15B] hover:bg-[#651D32]"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

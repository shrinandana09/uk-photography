import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, NAV_LINKS } from '../data/galleryData';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const mobileMenuOpen = openPath === pathname;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border-gold)]/45 bg-[#101010]/95 text-[#F7F3EB] backdrop-blur-md">
      {/* Subtle ceremonial maroon top hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#651D32] via-[#C6A15B]/70 to-[#651D32]" />

      <div className="container-studio flex h-20 items-center justify-between gap-3 sm:gap-6">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5"
          aria-label="UK Photography — South Indian Traditions Home"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt=""
            width={BRAND_ASSETS.logoWidth}
            height={BRAND_ASSETS.logoHeight}
            className="h-10 w-auto shrink-0 object-contain sm:h-12"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-[family-name:var(--font-heading)] text-base font-semibold tracking-[0.14em] text-[#F7F3EB] transition-colors duration-200 group-hover:text-[#C6A15B] sm:text-xl sm:tracking-[0.2em]">
              UK PHOTOGRAPHY
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[9px] font-medium tracking-[0.2em] text-[#C6A15B] uppercase sm:text-[10px] sm:tracking-[0.26em]">
              <span
                className="hidden h-[1px] w-3.5 bg-[#C6A15B]/70 sm:inline-block"
                aria-hidden="true"
              />
              South Indian Traditions
            </span>
          </span>
        </Link>

        {/* Desktop Navigation (1024px+) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                [
                  'group relative whitespace-nowrap py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-200 xl:tracking-[0.2em]',
                  isActive ? 'text-[#C6A15B]' : 'text-[#F7F3EB]/85 hover:text-[#C6A15B]',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#C6A15B]"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: EASE_OUT_EXPO }
                      }
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-[#C6A15B]/55 transition-transform duration-200 group-hover:scale-x-100"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile / Tablet Menu Toggle (< 1024px) */}
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/45 text-[#F7F3EB] transition-colors duration-200 hover:border-[#C6A15B] hover:bg-[#651D32]/30 hover:text-[#C6A15B] lg:hidden"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.26, ease: EASE_OUT_EXPO }}
            className="max-h-[calc(100dvh-5.25rem)] overflow-y-auto border-t border-[var(--color-border-dark)] bg-[#101010] lg:hidden"
          >
            <div className="container-studio flex flex-col gap-1.5 py-5">
              {NAV_LINKS.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    delay: prefersReducedMotion ? 0 : index * 0.03,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpenPath(null)}
                    className={({ isActive }) =>
                      [
                        'block rounded-sm border-l-2 px-4 py-3 text-xs font-medium tracking-[0.22em] uppercase transition-colors duration-200',
                        isActive
                          ? 'border-[#C6A15B] bg-[#651D32]/35 text-[#C6A15B]'
                          : 'border-transparent text-[#F7F3EB]/85 hover:border-[#C6A15B]/45 hover:bg-white/[0.04] hover:text-[#C6A15B]',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <p className="mt-3 border-t border-[var(--color-border-dark)] pt-3 text-[11px] tracking-[0.18em] text-[#b9b1a6] uppercase">
                South Indian Traditional Photography &amp; Films
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

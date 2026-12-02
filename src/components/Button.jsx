import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const SIZE_CLASSES = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

function getVariantClass(variant, surface) {
  if (variant === 'secondary') {
    return surface === 'dark' ? 'btn-secondary-dark' : 'btn-secondary-light';
  }
  return 'btn-primary';
}

/**
 * Reusable studio button supporting primary champagne-gold and secondary outlined variants.
 * Renders as React Router Link (`to`), anchor (`href`), or native `<button>`.
 */
export default function Button({
  children,
  variant = 'primary',
  surface = 'light',
  size = 'md',
  fullWidth = false,
  to,
  href,
  type = 'button',
  className = '',
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const variantClass = getVariantClass(variant, surface);
  const sizeClass = SIZE_CLASSES[size] ?? '';
  const widthClass = fullWidth ? 'w-full sm:w-auto' : '';
  const combinedClassName = `btn-base ${variantClass} ${sizeClass} ${widthClass} ${className}`.trim();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.985 },
        transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
      };

  const wrapperClass = fullWidth ? 'inline-flex w-full sm:w-auto' : 'inline-flex';

  if (to) {
    return (
      <motion.span className={wrapperClass} {...motionProps}>
        <Link to={to} className={combinedClassName} {...props}>
          {children}
        </Link>
      </motion.span>
    );
  }

  if (href) {
    return (
      <motion.span className={wrapperClass} {...motionProps}>
        <a href={href} className={combinedClassName} {...props}>
          {children}
        </a>
      </motion.span>
    );
  }

  return (
    <motion.span className={wrapperClass} {...motionProps}>
      <button type={type} className={combinedClassName} {...props}>
        {children}
      </button>
    </motion.span>
  );
}

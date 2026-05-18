import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.97 }}
      disabled={disabled || loading}
      className={`${base} disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {loading && (
        <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
      )}
      {children}
    </motion.button>
  );
}

import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', as = 'div', tinted = false, hover = true, ...props }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      whileHover={hover ? { y: -4 } : undefined}
      className={`relative overflow-hidden rounded-2xl ${
        tinted ? 'glass-tinted' : 'glass'
      } p-6 sm:p-8 ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

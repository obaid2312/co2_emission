import { motion } from 'framer-motion';

export default function BrandBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 select-none pointer-events-auto"
    >
      <div className="glass rounded-full flex items-center gap-2 pl-1.5 pr-3 sm:pr-4 py-1 shadow-glass">
        <img
          src="/digital-hammerr-logo.jpeg"
          alt="Digital Hammerr"
          className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover bg-white"
        />
        <div className="leading-tight">
          <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-eco-muted font-semibold">
            Crafted by
          </div>
          <div className="text-xs sm:text-sm font-display font-bold text-eco-ink -mt-0.5">
            Digital Hammerr
          </div>
        </div>
      </div>
    </motion.div>
  );
}

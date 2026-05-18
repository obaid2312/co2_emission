import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${alignClass} mb-10 sm:mb-14`}
    >
      {eyebrow && <span className="heading-eyebrow">{eyebrow}</span>}
      <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-eco-ink leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-eco-muted max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.header>
  );
}

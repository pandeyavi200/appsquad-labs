import { motion } from 'framer-motion';

export default function Heading({ badge, title, subtitle, center = true }) {
  return (
    <motion.div
      className={`mb-16 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
    >
      {badge && (
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-brand-light uppercase backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-light" />
          {badge}
        </span>
      )}
      <h2 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-gray-400 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}

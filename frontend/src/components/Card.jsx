import { motion } from 'framer-motion';

export default function Card({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={`group rounded-2xl border border-line bg-glass backdrop-blur-sm transition-all duration-500 hover:border-line-hover hover:bg-glass-hover hover:shadow-2xl ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -3 }}
    >
      {children}
    </motion.div>
  );
}

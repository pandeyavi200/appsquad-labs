import { motion } from 'framer-motion';

export default function Glow({ className = '', delay = 0 }) {
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`}
      animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.38, 0.18] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

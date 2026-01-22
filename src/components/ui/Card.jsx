import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className={`
        bg-dark-800 border border-zinc-800 rounded-xl p-6
        ${hover ? 'card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

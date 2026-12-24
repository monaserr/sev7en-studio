import { motion } from 'framer-motion';

/* Scroll-triggered fade/rise (Framer Motion whileInView).
   MotionConfig reducedMotion="user" in App.jsx calms this automatically. */
export default function Reveal({ children, className = '', as = 'div', delay = 0, id }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.8, 0.24, 1] }}
    >
      {children}
    </Tag>
  );
}

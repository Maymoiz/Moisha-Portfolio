import { motion, type HTMLMotionProps } from 'framer-motion'

export default function GlassCard({ className = '', ...props }: HTMLMotionProps<'div'>) {
  return (
    <motion.div
      className={`glass ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      {...props}
    />
  )
}
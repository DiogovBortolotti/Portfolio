import { useScrollReveal } from '../hooks/useScrollReveal'
import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 14, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useScrollReveal()

  const MotionTag = motion[Tag] || motion.div

  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: 0.7,
        delay: Math.min(delay, 5) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  )
}
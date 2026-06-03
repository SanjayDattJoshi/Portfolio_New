import { motion, MotionValue } from 'framer-motion'

interface AnimatedLetterProps {
  children: string
  opacity: MotionValue<number>
}

export default function AnimatedLetter({ children, opacity }: AnimatedLetterProps) {
  return (
    <motion.span style={{ opacity }} className="transition-opacity">
      {children}
    </motion.span>
  )
}

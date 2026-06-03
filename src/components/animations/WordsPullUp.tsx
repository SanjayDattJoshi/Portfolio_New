import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface WordsPullUpProps {
  text: string
  className?: string
  showAsterisk?: boolean
}

export default function WordsPullUp({ text, className = '', showAsterisk = false }: WordsPullUpProps) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })
  const words = text.split(' ')

  return (
    <div ref={ref} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.08,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="inline-block mr-2 relative"
        >
          {word}
          {showAsterisk && index === words.length - 1 && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: (words.length) * 0.08 }}
              className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] primary-text"
            >
              *
            </motion.span>
          )}
        </motion.span>
      ))}
    </div>
  )
}

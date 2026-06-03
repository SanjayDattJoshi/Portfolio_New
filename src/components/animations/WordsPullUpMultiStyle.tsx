import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface Segment {
  text: string
  className?: string
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[]
  className?: string
}

export default function WordsPullUpMultiStyle({
  segments,
  className = ''
}: WordsPullUpMultiStyleProps) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })
  const words: Array<{ word: string; className: string }> = []

  segments.forEach((segment) => {
    const segmentWords = segment.text.split(' ')
    segmentWords.forEach((word) => {
      words.push({ word, className: segment.className || '' })
    })
  })

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {words.map((item, index) => (
        <motion.span
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.08,
            ease: [0.16, 1, 0.3, 1]
          }}
          className={`inline-block mr-2 ${item.className}`}
        >
          {item.word}
        </motion.span>
      ))}
    </div>
  )
}

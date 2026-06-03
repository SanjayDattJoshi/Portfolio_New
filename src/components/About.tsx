import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import WordsPullUpMultiStyle from './animations/WordsPullUpMultiStyle'
import AnimatedLetter from './animations/AnimatedLetter'
import { useRef } from 'react'

// Separate component so useTransform is called at the top level of a component (not inside .map)
interface ScrollCharProps {
  char: string
  scrollYProgress: MotionValue<number>
  charProgress: number
}

function ScrollChar({ char, scrollYProgress, charProgress }: ScrollCharProps) {
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, charProgress - 0.1), Math.min(1, charProgress + 0.05)],
    [0.2, 1]
  )
  return <AnimatedLetter opacity={opacity}>{char}</AnimatedLetter>
}

export default function About() {
  const { ref: containerRef, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ['start 0.8', 'end 0.2']
  })

  const aboutText = "I'm a passionate full-stack developer with expertise in MERN stack, system design, and data structures. I build scalable applications that solve real-world problems. With experience across web development, backend architecture, and creative coding, I create digital solutions that are both functional and delightful."

  const headingSegments = [
    { text: 'Sanjay Datt Joshi,', className: 'font-normal' },
    { text: 'Full Stack Developer.', className: 'italic font-serif' },
    { text: 'Building amazing products.', className: 'font-normal' }
  ]

  return (
    <section id="about" className="bg-black py-20 md:py-32 px-4 md:px-6" ref={containerRef}>
      <div className="max-w-6xl mx-auto bg-[#101010] rounded-2xl p-8 md:p-16">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary text-[10px] sm:text-xs uppercase tracking-widest mb-8"
        >
          About Me
        </motion.p>

        {/* Heading */}
        <div className="mb-12">
          <WordsPullUpMultiStyle
            segments={headingSegments}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] primary-text"
          />
        </div>

        {/* Body Paragraph with Character Animation */}
        <motion.p
          ref={bodyRef}
          className="text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl mx-auto"
        >
          {aboutText.split('').map((char, index) => (
            <ScrollChar
              key={index}
              char={char}
              scrollYProgress={scrollYProgress}
              charProgress={index / aboutText.length}
            />
          ))}
        </motion.p>
      </div>
    </section>
  )
}

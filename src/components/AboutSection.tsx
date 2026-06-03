import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const AboutSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const headingVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.1 },
    },
  }

  return (
    <section
      ref={ref}
      className="bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden relative"
    >
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Label */}
          <motion.p
            variants={itemVariants}
            className="text-white/40 text-sm tracking-widest uppercase mb-8"
          >
            About Us
          </motion.p>

          {/* Heading */}
          <motion.h2
            variants={headingVariants}
            className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight"
          >
            <span className="italic text-white/60">Pioneering ideas</span> for
            <br className="hidden md:block" />
            <span className="italic text-white/60">minds that create, build, and inspire.</span>
          </motion.h2>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection

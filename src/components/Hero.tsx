import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight } from 'lucide-react'
import WordsPullUp from './animations/WordsPullUp'

export default function Hero() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })
  const { ref: descInView, inView: descVisible } = useInView({ triggerOnce: true, rootMargin: '-100px' })
  const { ref: btnRef, inView: btnVisible } = useInView({ triggerOnce: true, rootMargin: '-100px' })

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

  return (
    <section className="relative h-screen bg-black overflow-hidden p-4 md:p-6 flex items-center justify-center" ref={ref}>
      {/* Background Video */}
      <div className="absolute inset-0 rounded-2xl md:rounded-[2rem] overflow-hidden m-4 md:m-6">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
        />
        {/* Noise Overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay" />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      </div>

      {/* Content Container */}
      <div className="relative w-full h-full flex flex-col justify-end p-4 md:p-12 lg:p-16">
        {/* Hero Heading and Description Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end">
          {/* Left Column - Heading */}
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <WordsPullUp text="Hi" showAsterisk className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] primary-text" />
            </motion.div>
          </div>

          {/* Right Column - Description and CTA */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Description */}
            <motion.p
              ref={descInView}
              initial={{ opacity: 0, y: 20 }}
              animate={descVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, ease: customEase, delay: 0.5 }}
              className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2]"
            >
              Full Stack Developer & Creative Technologist building immersive digital experiences with modern web technologies.
            </motion.p>

            {/* CTA Button */}
            <motion.a
              ref={btnRef}
              initial={{ opacity: 0, y: 20 }}
              animate={btnVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, ease: customEase, delay: 0.7 }}
              href="#projects"
              className="group inline-flex items-center gap-2 bg-primary rounded-full px-6 py-3 sm:px-8 sm:py-4 w-fit hover:gap-3 transition-all"
            >
              <span className="text-black font-medium text-sm sm:text-base">View My Work</span>
              <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5 text-primary" />
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}

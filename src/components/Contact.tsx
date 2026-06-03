import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import WordsPullUpMultiStyle from './animations/WordsPullUpMultiStyle'
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react'

const contactLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/SanjayDattJoshi',
    color: 'hover:text-primary'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/sanjay-datt',
    color: 'hover:text-primary'
  },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:sanjayjoshi7409882635@gmail.com',
    color: 'hover:text-primary'
  }
]

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })

  const headerSegments = [
    { text: 'Let\'s Create Something Amazing.', className: 'font-normal' },
    { text: 'Reach out and let\'s discuss your next project.', className: 'font-normal text-gray-500' }
  ]

  return (
    <section id="contact" className="bg-black py-20 md:py-32 px-4 md:px-6 relative" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <WordsPullUpMultiStyle
            segments={headerSegments}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal primary-text"
          />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col items-center gap-3 p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-all"
              >
                <Icon className={`w-8 h-8 text-gray-400 ${link.color} transition-colors`} />
                <span className="text-sm font-medium primary-text group-hover:text-primary transition-colors">
                  {link.label}
                </span>
              </motion.a>
            )
          })}
        </div>

        {/* CTA Button */}
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          href="mailto:hello@sanjay.dev"
          className="group inline-flex items-center gap-3 bg-primary rounded-full px-8 py-4 hover:gap-4 transition-all"
        >
          <span className="text-black font-medium">Send Me an Email</span>
          <div className="bg-black rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ArrowRight className="w-5 h-5 text-primary" />
          </div>
        </motion.a>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-gray-500 text-sm"
        >
          © 2026 Sanjay Datt Joshi. Built with React, Tailwind CSS, and Framer Motion.
        </motion.p>
      </div>
    </section>
  )
}

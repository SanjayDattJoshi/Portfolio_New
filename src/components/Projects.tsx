import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github } from 'lucide-react'
import WordsPullUpMultiStyle from './animations/WordsPullUpMultiStyle'

const projects = [
  {
    id: 1,
    title: 'Creator Hub',
    description: 'A comprehensive platform for content creators to manage, monetize, and grow their audience.',
    tech: ['MERN Stack', 'Stripe API', 'AWS S3', 'WebSockets'],
    link: 'https://github.com/SanjayDattJoshi/Creater-Hub',
    color: 'from-purple-500/20 to-pink-500/20',
    features: ['Creator Dashboard', 'Analytics', 'Content Management', 'Monetization']
  },
  {
    id: 2,
    title: 'Disaster Resource Routing Manager',
    description: 'Intelligent system for routing disaster relief resources to affected areas with real-time optimization.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Geospatial Data'],
    link: 'https://github.com/SanjayDattJoshi/DRRM',
    color: 'from-blue-500/20 to-cyan-500/20',
    features: ['Real-time Routing', 'Resource Allocation', 'Emergency Response', 'Data Visualization']
  },
  {
    id: 3,
    title: 'Wanderlust',
    description: 'Full-stack travel planning application with interactive maps, reviews, and booking integration.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Google Maps API'],
    link: 'https://github.com/SanjayDattJoshi/wanderlust',
    color: 'from-green-500/20 to-emerald-500/20',
    features: ['Trip Planning', 'Destination Reviews', 'Booking System', 'Travel Timeline']
  }
]

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })

  const headerSegments = [
    { text: 'Featured Projects.', className: 'font-normal' },
    { text: 'Innovative solutions for real-world problems.', className: 'font-normal text-gray-500' }
  ]

  return (
    <section id="projects" className="bg-black min-h-screen py-20 md:py-32 px-4 md:px-6 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <WordsPullUpMultiStyle
            segments={headerSegments}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal primary-text"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={`group relative bg-gradient-to-br ${project.color} border border-gray-800 rounded-2xl p-8 overflow-hidden hover:border-gray-700 transition-all duration-300 h-full flex flex-col`}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-[#212121]/30 group-hover:bg-[#212121]/50 transition-colors" />

              {/* Content */}
              <div className="relative z-10 flex flex-col gap-6 h-full">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold primary-text mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[10px] sm:text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-xs px-2.5 py-1 border border-gray-700 text-gray-400 rounded-full hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-gray-800">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm primary-text hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View Code
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm primary-text hover:text-primary transition-colors ml-auto"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

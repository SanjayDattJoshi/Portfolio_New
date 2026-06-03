import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import WordsPullUpMultiStyle from './animations/WordsPullUpMultiStyle'
import { Code2, Database, Cpu, Zap } from 'lucide-react'

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'HTML/CSS', 'JavaScript']
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Firebase', 'REST APIs', 'Socket.io']
  },
  {
    title: 'System Design & DSA',
    icon: Cpu,
    skills: ['Data Structures', 'Algorithms', 'System Architecture', 'Database Design', 'Scalability', 'Optimization']
  },
  {
    title: 'Tools & Deployment',
    icon: Zap,
    skills: ['Git & GitHub', 'Docker', 'AWS S3', 'Vercel', 'Vite', 'npm/yarn', 'VS Code']
  }
]

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-100px' })

  const headerSegments = [
    { text: 'Technical Expertise.', className: 'font-normal' },
    { text: 'MERN Stack, System Design, and Modern Web Technologies.', className: 'font-normal text-gray-500' }
  ]

  return (
    <section id="skills" className="bg-black py-20 md:py-32 px-4 md:px-6 relative" ref={ref}>
      <div className="bg-noise absolute inset-0 opacity-[0.15]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <WordsPullUpMultiStyle
            segments={headerSegments}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal primary-text"
          />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.6,
                  delay: categoryIndex * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="group bg-[#212121] border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-gray-700 transition-all duration-300"
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold primary-text mb-4 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1, scale: 1.05 }}
                      className="text-xs px-3 py-2 bg-gray-900 text-gray-300 rounded-lg hover:bg-primary/10 hover:text-primary transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

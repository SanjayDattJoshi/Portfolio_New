import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="hidden md:flex justify-center pt-4">
        <div className="bg-black rounded-b-3xl px-8 py-2 border border-gray-800">
          <div className="flex gap-12 lg:gap-14">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm primary-text hover:text-primary transition-colors"
                style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E1E0CC'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)'}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden flex justify-between items-center p-4">
        <h1 className="text-xl font-bold primary-text">Sanjay Datt Joshi</h1>
        <button onClick={() => setIsOpen(!isOpen)} className="primary-text">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 border-b border-gray-800">
          <div className="flex flex-col gap-4 p-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm primary-text hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

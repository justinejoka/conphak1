'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/mission', label: 'Teams' },
    { href: '/contact', label: 'Contact' },
  ]

  if (!mounted) return null

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled
          ? 'bg-white text-black shadow-sm'
          : 'bg-transparent text-black'
        }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img src="/images/logo.png" alt="Conphak Logo" className="h-10 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {menuItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition hover:text-red-600 ${pathname === href ? 'text-red-600' : ''
                }`}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/donate"
            className="ml-4 px-5 py-2 bg-red-600 text-white rounded-full text-sm font-semibold hover:bg-red-700 transition"
          >
            Join us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white text-black border-t">
          <div className="px-4 py-4 space-y-4">
            {menuItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block text-gray-700 hover:text-red-600 text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            ))}

            <Link
              href="/donate"
              className="block bg-red-600 text-white text-center px-6 py-2 rounded-full text-sm font-semibold hover:bg-red-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Join Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, GraduationCap } from 'lucide-react'

/**
 * Sticky Navbar Component
 * 
 * Edit Instructions:
 * - Update institute name in the logo section
 * - Modify navigation links in the navLinks array
 * - Change logo icon if needed
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#courses', label: 'Courses' },
    { href: '#results', label: 'Results' },
    { href: '#about', label: 'About' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className={`p-2 rounded-lg transition-colors ${
              isScrolled ? 'bg-primary text-primary-foreground' : 'bg-primary-foreground/10 text-primary-foreground'
            }`}>
              <GraduationCap className="h-6 w-6 md:h-8 md:w-8" />
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-lg md:text-xl transition-colors ${
                isScrolled ? 'text-foreground' : 'text-primary-foreground'
              }`}>
                Excellence Academy
              </span>
              <span className={`text-xs transition-colors ${
                isScrolled ? 'text-muted-foreground' : 'text-primary-foreground/80'
              }`}>
                Est. 2010
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isScrolled 
                    ? 'text-foreground hover:bg-accent hover:text-accent-foreground' 
                    : 'text-primary-foreground hover:bg-primary-foreground/10'
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button 
              size="sm" 
              className="ml-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              Enroll Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-md transition-colors ${
              isScrolled 
                ? 'text-foreground hover:bg-accent' 
                : 'text-primary-foreground hover:bg-primary-foreground/10'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border/10 mt-2">
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    isScrolled 
                      ? 'text-foreground hover:bg-accent' 
                      : 'text-primary-foreground hover:bg-primary-foreground/10'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button 
                size="sm" 
                className="mt-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                Enroll Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

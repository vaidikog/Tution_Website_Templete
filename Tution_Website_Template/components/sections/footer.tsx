import { GraduationCap, Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react'

/**
 * Footer Component
 * 
 * Edit Instructions:
 * - Update social media links
 * - Modify quick links
 * - Change contact information
 * - Update copyright year and text
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#courses', label: 'Courses' },
    { href: '#results', label: 'Results' },
    { href: '#about', label: 'About Us' },
    { href: '#fees', label: 'Fee Structure' },
    { href: '#contact', label: 'Contact' },
  ]

  const courses = [
    'JEE Preparation',
    'NEET Preparation',
    'Board Exams',
    'Foundation Course',
    'Online Classes',
  ]

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-background/10 rounded-lg">
                <GraduationCap className="h-6 w-6 text-background" />
              </div>
              <span className="font-bold text-xl text-background">Excellence Academy</span>
            </div>
            <p className="text-background/80 text-sm mb-4 leading-relaxed">
              Leading coaching institute in India providing quality education for competitive exams and board preparations since 2010.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-background/10 hover:bg-background/20 rounded-md transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5 text-background" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-background/80 hover:text-background text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Our Courses</h3>
            <ul className="space-y-2">
              {courses.map((course, index) => (
                <li key={index} className="text-background/80 text-sm">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-5 w-5 text-background/60 flex-shrink-0 mt-0.5" />
                <span className="text-background/80">
                  Shop No. 12-15, 2nd Floor,<br />
                  Central Plaza, MG Road,<br />
                  Bangalore - 560001
                </span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-5 w-5 text-background/60 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-background/80 hover:text-background transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-5 w-5 text-background/60 flex-shrink-0" />
                <a href="mailto:info@excellenceacademy.com" className="text-background/80 hover:text-background transition-colors">
                  info@excellenceacademy.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/70 text-sm text-center md:text-left">
              © {currentYear} Excellence Academy. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-background/70 hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-background/70 hover:text-background transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

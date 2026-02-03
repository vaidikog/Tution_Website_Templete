import { Button } from '@/components/ui/button'
import { Phone, MessageCircle } from 'lucide-react'

/**
 * Hero Section Component
 * 
 * Edit Instructions:
 * - Update headline and subheadline text below
 * - Replace background image URL in the style prop
 * - Modify CTA button text and links
 */
export function Hero() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2000')",
        }}
      >
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 text-balance">
          Shape Your Future with Excellence
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto text-pretty">
          Join India's most trusted coaching institute. Expert faculty, proven results, and personalized attention for Classes 6-12, JEE, NEET & Board Exams.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6"
          >
            Enroll Now
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 text-lg px-8 py-6"
          >
            View Courses
          </Button>
        </div>

        {/* Quick Contact */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <a 
            href="tel:+919876543210" 
            className="flex items-center gap-2 text-primary-foreground hover:text-secondary transition-colors"
          >
            <Phone className="h-5 w-5" />
            <span className="text-lg">+91 98765 43210</span>
          </a>
          <span className="hidden sm:inline text-primary-foreground/50">|</span>
          <a 
            href="https://wa.me/919876543210" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary-foreground hover:text-secondary transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-lg">WhatsApp Us</span>
          </a>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-12 md:h-20 fill-background">
          <path d="M0,0 C300,60 900,60 1200,0 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  )
}

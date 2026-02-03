import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { Courses } from '@/components/sections/courses'
import { Results } from '@/components/sections/results'
import { WhyChooseUs } from '@/components/sections/why-choose-us'
import { Testimonials } from '@/components/sections/testimonials'
import { FeeStructure } from '@/components/sections/fee-structure'
import { Timings } from '@/components/sections/timings'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/sections/footer'

/**
 * Excellence Academy - Indian Coaching Institute Website Template
 * 
 * This is a fully responsive, static website template built with Next.js and Tailwind CSS.
 * 
 * EDIT INSTRUCTIONS:
 * - Each section is a separate component in /components/sections/
 * - Open each component file to customize content, images, and styling
 * - All components have detailed edit instructions at the top
 * - No backend required - this is a frontend-only template
 * 
 * TO CUSTOMIZE:
 * 1. Update institute name, logo, and colors in components
 * 2. Replace placeholder text with your actual content
 * 3. Update contact information (phone, email, address)
 * 4. Replace background images with your own
 * 5. Modify Google Maps embed URL with your location
 * 6. Update social media links in footer
 * 
 * COLOR CUSTOMIZATION:
 * - Edit /app/globals.css to change the color scheme
 * - Primary color: Used for main branding elements
 * - Secondary color: Used for CTAs and accents
 * 
 * DEPLOYMENT:
 * - Deploy to Vercel, Netlify, or any static hosting platform
 * - See README.md for detailed deployment instructions
 */
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <Courses />
      <Results />
      <WhyChooseUs />
      <Testimonials />
      <FeeStructure />
      <Timings />
      <Contact />
      <Footer />
    </main>
  )
}

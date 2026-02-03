import { Card, CardContent } from '@/components/ui/card'
import { Quote, Star } from 'lucide-react'

/**
 * Testimonials Section
 * 
 * Edit Instructions:
 * - Update testimonials in the testimonials array
 * - Add student names, courses, and feedback
 * - Modify the number of stars for each review
 */
export function Testimonials() {
  const testimonials = [
    {
      name: 'Arjun Mehta',
      course: 'JEE Advanced 2024',
      achievement: 'AIR 156',
      review: 'The faculty at Excellence Academy are outstanding. Their teaching methodology and regular tests helped me crack JEE with a good rank. The doubt-clearing sessions were particularly helpful.',
      rating: 5,
    },
    {
      name: 'Ananya Singh',
      course: 'NEET 2024',
      achievement: 'AIR 342',
      review: 'I am grateful to Excellence Academy for helping me achieve my dream of becoming a doctor. The comprehensive study material and mock tests were invaluable in my preparation.',
      rating: 5,
    },
    {
      name: 'Rohan Verma',
      course: 'CBSE 12th 2024',
      achievement: '96.4%',
      review: 'Excellent coaching institute with dedicated teachers. The small batch size ensured I got personal attention. Highly recommended for board exam preparation.',
      rating: 5,
    },
    {
      name: 'Kavya Iyer',
      course: 'JEE Mains 2024',
      achievement: '99.2 Percentile',
      review: 'The regular practice tests and detailed analysis helped me understand my weak areas. The teachers were always available to clear doubts. Thank you Excellence Academy!',
      rating: 5,
    },
    {
      name: 'Siddharth Joshi',
      course: 'Foundation Course',
      achievement: 'Class 10th - 98%',
      review: 'The foundation course built my concepts strong from an early age. This has helped me immensely in understanding advanced topics now. Great teaching staff!',
      rating: 5,
    },
    {
      name: 'Meera Kapoor',
      course: 'NEET 2024',
      achievement: 'AIR 589',
      review: 'Best coaching institute in the city! The study environment is excellent and the teachers genuinely care about student success. My family and I are very satisfied.',
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            What Our Students Say
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real success stories from students who achieved their goals with Excellence Academy
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 pb-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="h-8 w-8 text-primary/30" />
                </div>

                {/* Review Text */}
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm md:text-base">
                  {testimonial.review}
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Student Info */}
                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.course}</p>
                  <p className="text-sm font-medium text-primary mt-1">
                    {testimonial.achievement}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-4">
            Join our family of 5000+ successful students
          </p>
          <a 
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md font-medium transition-colors"
          >
            Start Your Success Story
          </a>
        </div>
      </div>
    </section>
  )
}

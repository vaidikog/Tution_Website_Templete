import { Card, CardContent } from '@/components/ui/card'
import { 
  Users, 
  BookCheck, 
  Video, 
  MessageSquare, 
  Award, 
  Clock,
  Target,
  TrendingUp 
} from 'lucide-react'

/**
 * Why Choose Us Section
 * 
 * Edit Instructions:
 * - Update features in the features array
 * - Modify feature titles and descriptions
 * - Change icons from lucide-react
 */
export function WhyChooseUs() {
  const features = [
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Learn from experienced teachers with proven track records in competitive exam preparation.',
    },
    {
      icon: BookCheck,
      title: 'Comprehensive Study Material',
      description: 'Get access to well-researched notes, practice papers, and reference materials.',
    },
    {
      icon: Video,
      title: 'Online & Offline Classes',
      description: 'Flexible learning options with both physical and digital classroom access.',
    },
    {
      icon: MessageSquare,
      title: 'Doubt Clearing Sessions',
      description: 'Regular doubt-solving sessions and one-on-one mentoring for personalized attention.',
    },
    {
      icon: Target,
      title: 'Regular Tests & Analysis',
      description: 'Weekly tests with detailed performance analysis to track your progress.',
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: '95% success rate with hundreds of students in top colleges across India.',
    },
    {
      icon: Award,
      title: 'Small Batch Size',
      description: 'Limited students per batch ensuring personalized attention to every student.',
    },
    {
      icon: Clock,
      title: 'Flexible Timings',
      description: 'Multiple batch timings to suit school schedules and student preferences.',
    },
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Why Choose Excellence Academy?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            We provide the perfect blend of quality education, experienced faculty, and result-oriented approach
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary"
              >
                <CardContent className="pt-6 pb-6">
                  <div className="mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary transition-colors">
                      <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 bg-primary text-primary-foreground rounded-lg p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-balance">
            Ready to Start Your Journey to Success?
          </h3>
          <p className="text-lg md:text-xl mb-6 opacity-90 text-pretty max-w-2xl mx-auto">
            Join thousands of successful students who achieved their dreams with us
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-md font-medium transition-colors"
            >
              Book Free Demo Class
            </a>
            <a 
              href="tel:+919876543210"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary-foreground/10 backdrop-blur-sm hover:bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/30 rounded-md font-medium transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

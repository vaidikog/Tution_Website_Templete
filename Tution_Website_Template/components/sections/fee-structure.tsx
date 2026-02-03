import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check } from 'lucide-react'

/**
 * Fee Structure Section
 * 
 * Edit Instructions:
 * - Update pricing plans in the plans array
 * - Modify course fees and features
 * - Add/remove features for each plan
 */
export function FeeStructure() {
  const plans = [
    {
      name: 'Foundation Course',
      classes: 'Class 6th to 10th',
      fee: '₹15,000',
      period: 'per year',
      features: [
        'All subjects covered',
        'Weekly tests',
        'Study material included',
        'Doubt clearing sessions',
        'Parent-teacher meetings',
      ],
      popular: false,
    },
    {
      name: 'Board Exam Course',
      classes: 'Class 11th & 12th',
      fee: '₹25,000',
      period: 'per year',
      features: [
        'PCM/PCB streams',
        'Comprehensive study material',
        'Regular mock tests',
        'Previous year papers',
        'Personalized attention',
        'Online class access',
      ],
      popular: true,
    },
    {
      name: 'JEE/NEET Course',
      classes: 'Class 11th & 12th',
      fee: '₹45,000',
      period: 'per year',
      features: [
        'Complete syllabus coverage',
        'Advanced study material',
        'Weekly tests + analysis',
        'All India mock tests',
        'Doubt solving sessions',
        'Online + offline classes',
        'Personal mentorship',
      ],
      popular: true,
    },
  ]

  const scholarshipInfo = [
    'Merit-based scholarships available',
    'Sibling discount: 10% off',
    'Early bird discount: 15% off (if enrolled 2 months before session)',
    'Special discounts for economically weaker sections',
  ]

  return (
    <section id="fees" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Fee Structure
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Affordable and transparent pricing with no hidden charges. Quality education at reasonable costs.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'border-2 border-primary shadow-lg scale-105' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{plan.classes}</p>
                <div className="mt-4">
                  <span className="text-4xl md:text-5xl font-bold text-primary">{plan.fee}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full mt-6 py-3 rounded-md font-medium transition-colors ${
                  plan.popular 
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                }`}>
                  Enroll Now
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Scholarship Info */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6 pb-6">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
              Scholarships & Discounts Available
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scholarshipInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{info}</span>
                </div>
              ))}
            </div>
            <p className="text-center mt-6 text-sm text-muted-foreground">
              * Contact us for detailed information on scholarships and payment plans
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

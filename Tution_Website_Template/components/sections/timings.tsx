import { Card, CardContent } from '@/components/ui/card'
import { Clock, Calendar } from 'lucide-react'

/**
 * Class Timings Section
 * 
 * Edit Instructions:
 * - Update batch timings in the batches array
 * - Modify days and time slots
 * - Add/remove batches as needed
 */
export function Timings() {
  const batches = [
    {
      name: 'Morning Batch',
      time: '6:00 AM - 8:00 AM',
      days: 'Monday to Saturday',
      suitable: 'Best for early risers and school students',
    },
    {
      name: 'Regular Batch',
      time: '4:00 PM - 7:00 PM',
      days: 'Monday to Saturday',
      suitable: 'Suitable for most students after school',
    },
    {
      name: 'Evening Batch',
      time: '7:00 PM - 9:00 PM',
      days: 'Monday to Saturday',
      suitable: 'For students preferring evening classes',
    },
    {
      name: 'Weekend Batch',
      time: '9:00 AM - 5:00 PM',
      days: 'Saturday & Sunday',
      suitable: 'Full-day intensive weekend coaching',
    },
  ]

  const additionalInfo = [
    'Sunday: Special doubt-clearing sessions (10 AM - 12 PM)',
    'Test Series: Every Sunday (2 PM - 5 PM)',
    'Flexible batch changes available based on performance',
    'Online classes available for all batches',
  ]

  return (
    <section id="timings" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Class Timings
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Flexible batch timings designed to fit your schedule without compromising on quality
          </p>
        </div>

        {/* Timings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {batches.map((batch, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {batch.name}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium text-foreground">{batch.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{batch.days}</span>
                      </div>
                      <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                        {batch.suitable}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Information */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6 pb-6">
            <h3 className="text-xl font-semibold text-foreground mb-4 text-center">
              Additional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {additionalInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-sm text-foreground">{info}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-3">
                Can't find a suitable time? Contact us for customized batch timings
              </p>
              <a 
                href="tel:+919876543210"
                className="inline-flex items-center justify-center px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md font-medium transition-colors text-sm"
              >
                Call to Discuss
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

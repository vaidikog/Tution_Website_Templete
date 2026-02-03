import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Atom, Calculator, FlaskConical, Users, Clock } from 'lucide-react'

/**
 * Courses Offered Section
 * 
 * Edit Instructions:
 * - Add/remove courses in the courses array
 * - Update course details (name, description, duration, batch size)
 * - Change icons by importing different icons from lucide-react
 */
export function Courses() {
  const courses = [
    {
      icon: Calculator,
      title: 'JEE (Main + Advanced)',
      description: 'Comprehensive preparation for IIT-JEE with experienced faculty and proven methodology.',
      duration: '2 Years',
      batchSize: '25-30',
      popular: true,
    },
    {
      icon: FlaskConical,
      title: 'NEET Preparation',
      description: 'Complete medical entrance exam preparation with focus on Biology, Chemistry & Physics.',
      duration: '2 Years',
      batchSize: '25-30',
      popular: true,
    },
    {
      icon: BookOpen,
      title: 'Board Exams (11th & 12th)',
      description: 'Score high in CBSE, ICSE, and State Board examinations with expert guidance.',
      duration: '1 Year',
      batchSize: '20-25',
      popular: false,
    },
    {
      icon: Atom,
      title: 'Foundation (6th to 10th)',
      description: 'Build strong fundamentals in Science and Mathematics for future competitive exams.',
      duration: '1 Year',
      batchSize: '20-25',
      popular: false,
    },
    {
      icon: Calculator,
      title: 'Mathematics Special',
      description: 'Advanced Mathematics coaching for boards and competitive examinations.',
      duration: '1 Year',
      batchSize: '15-20',
      popular: false,
    },
    {
      icon: FlaskConical,
      title: 'Science Special',
      description: 'Focused coaching in Physics, Chemistry, and Biology with practical approach.',
      duration: '1 Year',
      batchSize: '15-20',
      popular: false,
    },
  ]

  return (
    <section id="courses" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Courses
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose from our wide range of courses designed to help you excel in your academic journey
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <Card 
                key={index} 
                className="relative overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              >
                {course.popular && (
                  <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                    Popular
                  </Badge>
                )}
                <CardHeader>
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <CardTitle className="text-xl md:text-2xl">{course.title}</CardTitle>
                  <CardDescription className="text-base">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.batchSize} students</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

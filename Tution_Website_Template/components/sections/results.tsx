import React from "react"
import { Card, CardContent } from '@/components/ui/card'
import { Trophy, Award, Star, TrendingUp } from 'lucide-react'

/**
 * Results & Achievements Section
 * 
 * Edit Instructions:
 * - Update statistics in the stats array
 * - Modify achievement numbers and labels
 * - Add/remove stat cards as needed
 */
export function Results() {
  const stats = [
    {
      icon: Trophy,
      value: '500+',
      label: 'Students Selected in IIT/NIT',
      color: 'text-secondary',
    },
    {
      icon: Award,
      value: '850+',
      label: 'Medical College Admissions',
      color: 'text-primary',
    },
    {
      icon: Star,
      value: '95%',
      label: 'Board Exam Success Rate',
      color: 'text-secondary',
    },
    {
      icon: TrendingUp,
      value: '15+',
      label: 'Years of Excellence',
      color: 'text-primary',
    },
  ]

  const toppers = [
    { name: 'Rahul Sharma', exam: 'JEE Advanced', rank: 'AIR 42', score: '325/360' },
    { name: 'Priya Patel', exam: 'NEET', rank: 'AIR 128', score: '695/720' },
    { name: 'Amit Kumar', exam: 'JEE Mains', rank: 'AIR 215', score: '99.8%ile' },
    { name: 'Sneha Reddy', exam: 'CBSE 12th', rank: 'School Topper', score: '98.2%' },
  ]

  return (
    <section id="results" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Achievements
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Numbers that speak for themselves - a legacy of excellence and success
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow group">
                <CardContent className="pt-6 pb-6">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-muted rounded-full group-hover:scale-110 transition-transform">
                      <Icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </div>
                  <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Toppers */}
        <div className="bg-muted/30 rounded-lg p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Recent Toppers (2024)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {toppers.map((topper, index) => (
              <div 
                key={index} 
                className="bg-background rounded-lg p-4 border border-border hover:border-primary transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate">{topper.name}</h4>
                    <p className="text-sm text-muted-foreground">{topper.exam}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        {topper.rank}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{topper.score}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${className}`}>
      {children}
    </span>
  )
}

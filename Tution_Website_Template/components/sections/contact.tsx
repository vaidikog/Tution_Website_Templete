'use client'

import React from "react"

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { useState } from 'react'

/**
 * Contact Section with Form and Location
 * 
 * Edit Instructions:
 * - Update contact details (address, phone, email)
 * - Replace Google Maps embed URL with your location
 * - Modify form fields as needed
 * - Note: This is a frontend-only form (non-functional placeholder)
 */
export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // This is a placeholder function - no actual form submission
    alert('This is a demo template. In production, connect this form to your backend or email service.')
    console.log('Form data:', formData)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: 'Shop No. 12-15, 2nd Floor, Central Plaza,\nMG Road, Bangalore - 560001',
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+91 98765 43210\n+91 98765 43211',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@excellenceacademy.com\nadmissions@excellenceacademy.com',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: 'Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 2:00 PM',
    },
  ]

  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Have questions? We're here to help. Reach out to us and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <Card>
            <CardContent className="pt-6 pb-6">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="course" className="block text-sm font-medium text-foreground mb-2">
                    Interested Course
                  </label>
                  <Input
                    id="course"
                    type="text"
                    placeholder="e.g., JEE, NEET, Board Exams"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Submit Inquiry
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  * This is a demo form. Connect to your backend in production.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6 pb-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {info.details}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            {/* WhatsApp CTA */}
            <Card className="bg-secondary text-secondary-foreground">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-secondary-foreground/10 rounded-lg">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Quick Support on WhatsApp</h4>
                    <p className="text-sm opacity-90 mb-3">
                      Get instant answers to your queries
                    </p>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-foreground/10 hover:bg-secondary-foreground/20 rounded-md text-sm font-medium transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Google Maps */}
        <Card>
          <CardContent className="pt-6 pb-6">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Find Us on Map</h3>
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
              {/* Replace the src URL with your actual Google Maps embed URL */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7587080554157!2d77.60063!3d12.97194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDU4JzE5LjAiTiA3N8KwMzYnMDIuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Excellence Academy Location"
              />
            </div>
            <p className="text-sm text-muted-foreground mt-3 text-center">
              * Update the Google Maps embed URL with your actual location coordinates
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

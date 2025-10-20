"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin, Send } from "lucide-react"

interface ContactProps {
  scrollY: number
}

export default function Contact({ scrollY }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", phone: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/30 to-background overflow-hidden">
      {/* Decorative Snake Motif Near Form */}
      <div className="absolute top-20 right-0 w-40 h-40 opacity-40 hidden lg:block">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-snake-breathe" fill="none" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="contactSnakeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2d5a5a" />
              <stop offset="50%" stopColor="#3d6b6b" />
              <stop offset="100%" stopColor="#1a3a3a" />
            </linearGradient>
            <filter id="contactSnakeShadow">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
              <feOffset dx="1" dy="2" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Loosely coiled snake body */}
          <g filter="url(#contactSnakeShadow)">
            <path d="M 50 15 Q 65 20 70 35 Q 72 50 65 60 Q 55 70 40 65 Q 30 62 28 50 Q 27 38 35 30 Q 42 22 50 25"
              fill="url(#contactSnakeGrad)" opacity="0.88" />

            {/* Head with gentle sway */}
            <g className="animate-snake-head-sway" style={{ transformOrigin: "75px 35px" }}>
              <ellipse cx="75" cy="35" rx="6" ry="5" fill="url(#contactSnakeGrad)" opacity="0.92" />

              {/* Head texture */}
              <path d="M 73 33 Q 75 31 77 33" stroke="currentColor" strokeWidth="0.4" className="text-primary/40" />

              {/* Blinking eye */}
              <g className="animate-snake-eye-blink">
                <circle cx="80" cy="34" r="1" fill="currentColor" className="text-primary" />
                <circle cx="80" cy="34" r="0.3" fill="white" />
              </g>
            </g>

            {/* Tail with subtle motion */}
            <g className="animate-snake-tail-wag" style={{ transformOrigin: "28px 50px" }}>
              <path d="M 28 50 Q 20 55 12 62" stroke="url(#contactSnakeGrad)" strokeWidth="1.8" opacity="0.70" />
            </g>
          </g>

          {/* Scale texture detail */}
          <g opacity="0.12">
            <circle cx="55" cy="30" r="1" fill="currentColor" className="text-primary" />
            <circle cx="65" cy="45" r="0.9" fill="currentColor" className="text-primary" />
            <circle cx="50" cy="60" r="1" fill="currentColor" className="text-primary" />
            <circle cx="40" cy="50" r="0.8" fill="currentColor" className="text-primary" />
          </g>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Get in Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your waterfront? Contact us today for a free consultation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Phone */}
            <div className="flex gap-4 hover-glow p-6 rounded-lg">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Call Us</h3>
                <a href="tel:863-215-9440" className="text-primary hover:text-primary/80 transition-colors">
                  863-215-9440
                </a>
                <p className="text-sm text-muted-foreground mt-1">Matthew Dilts</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 hover-glow p-6 rounded-lg">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Email</h3>
                <p className="text-muted-foreground">Contact via phone for fastest response</p>
              </div>
            </div>

            {/* Service Areas */}
            <div className="flex gap-4 hover-glow p-6 rounded-lg">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Service Areas</h3>
                <p className="text-muted-foreground">Polk County, Lake County, Hernando County & surrounding areas</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-8 rounded-xl border border-primary/20 bg-card/50 backdrop-blur"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg bg-background border border-primary/20 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg bg-background border border-primary/20 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg bg-background border border-primary/20 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your email"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-background border border-primary/20 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Tell us about your project"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover-glow transition-all"
            >
              <Send size={18} />
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

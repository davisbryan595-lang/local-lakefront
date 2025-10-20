"use client"

import { Trees, Droplets, Trash2 } from "lucide-react"

interface ServicesProps {
  scrollY: number
}

const services = [
  {
    icon: Trees,
    title: "Tree Removal",
    description: "Professional tree removal services for waterfront properties, ensuring safe and efficient clearing.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Droplets,
    title: "Aquatic Weed Removal",
    description: "Expert aquatic weed management to restore water clarity and improve lakefront aesthetics.",
    color: "from-secondary/20 to-secondary/5",
  },
  {
    icon: Trash2,
    title: "Junk & Debris Removal",
    description: "Complete debris removal and cleanup services for pristine waterfront restoration.",
    color: "from-accent/20 to-accent/5",
  },
]

export default function Services({ scrollY }: ServicesProps) {
  return (
    <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive waterfront restoration solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className={`group relative p-8 rounded-xl border border-primary/20 bg-gradient-to-br ${service.color} hover-glow transition-all duration-300 cursor-pointer`}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Icon */}
                <div className="mb-6 inline-block p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon size={32} className="text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>

                {/* Hover indicator */}
                <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-semibold">Learn More</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>

        {/* Decorative Realistic Snake Between Sections */}
        <div className="mt-24 flex justify-center">
          <div className="w-64 h-32">
            <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="servicesSnakeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2d5a5a" />
                  <stop offset="35%" stopColor="#3d6b6b" />
                  <stop offset="65%" stopColor="#2d5a5a" />
                  <stop offset="100%" stopColor="#1a3a3a" />
                </linearGradient>
                <filter id="servicesSnakeShadow">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" />
                  <feOffset dx="1.5" dy="3" result="offsetblur" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="0.35" />
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Coiled snake body divider */}
              <g filter="url(#servicesSnakeShadow)" className="animate-snake-wrap">
                {/* First coil */}
                <path d="M 20 60 Q 40 40 60 50 Q 75 58 70 75 Q 60 85 45 78 Q 30 72 25 60"
                  fill="url(#servicesSnakeGrad)" opacity="0.92" />

                {/* Second coil */}
                <path d="M 65 50 Q 85 35 105 48 Q 118 58 113 75 Q 103 88 90 82 Q 75 76 70 65"
                  fill="url(#servicesSnakeGrad)" opacity="0.90" />

                {/* Third coil into head */}
                <path d="M 110 50 Q 130 38 150 52 Q 165 62 160 80 Q 150 92 135 85 Q 120 78 115 65"
                  fill="url(#servicesSnakeGrad)" opacity="0.88" />

                {/* Head section */}
                <g className="animate-snake-head-sway" style={{ transformOrigin: "175px 55px" }}>
                  <ellipse cx="175" cy="55" rx="10" ry="8" fill="url(#servicesSnakeGrad)" opacity="0.96" />

                  {/* Head details */}
                  <path d="M 172 52 Q 175 50 178 52" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />

                  {/* Eye with blink */}
                  <g className="animate-snake-eye-blink">
                    <circle cx="182" cy="53" r="1.2" fill="currentColor" className="text-primary" />
                    <circle cx="182" cy="53" r="0.4" fill="white" />
                  </g>
                </g>

                {/* Tail flowing */}
                <g className="animate-snake-tail-wag" style={{ transformOrigin: "20px 60px" }}>
                  <path d="M 20 58 Q 10 50 2 35" stroke="url(#servicesSnakeGrad)" strokeWidth="2.2" opacity="0.80" />
                  <path d="M 22 62 Q 12 55 5 42" stroke="url(#servicesSnakeGrad)" strokeWidth="1.5" opacity="0.60" />
                </g>
              </g>

              {/* Body texture details */}
              <g opacity="0.15">
                <circle cx="40" cy="50" r="1.2" fill="currentColor" className="text-primary" />
                <circle cx="60" cy="52" r="1.1" fill="currentColor" className="text-primary" />
                <circle cx="85" cy="48" r="1.2" fill="currentColor" className="text-primary" />
                <circle cx="105" cy="50" r="1.1" fill="currentColor" className="text-primary" />
                <circle cx="130" cy="48" r="1.2" fill="currentColor" className="text-primary" />
                <circle cx="150" cy="55" r="1" fill="currentColor" className="text-primary" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

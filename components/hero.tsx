"use client"

import { useState } from "react"
import { ChevronDown, Phone } from "lucide-react"

interface HeroProps {
  scrollY: number
}

export default function Hero({ scrollY }: HeroProps) {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <section className="relative w-full h-screen overflow-hidden pt-20">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=1080&width=1920&query=lakefront%20restoration%20waterfront%20cleanup%20trees%20aquatic%20weed%20removal)",
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 z-10">
        {/* Logo */}
        <div className="mb-8 animate-float">
          <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto" fill="none">
            <defs>
              <linearGradient id="snakeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(85, 239, 196)" />
                <stop offset="100%" stopColor="rgb(45, 212, 191)" />
              </linearGradient>
            </defs>
            {/* Snake body */}
            <path
              d="M50 80 Q70 60 90 70 Q110 80 100 100 Q90 120 70 110 Q50 100 50 80"
              fill="url(#snakeGradient)"
              opacity="0.9"
            />
            <path
              d="M100 100 Q120 90 140 100 Q150 110 140 130 Q120 140 100 130"
              fill="url(#snakeGradient)"
              opacity="0.8"
            />
            {/* Head */}
            <circle cx="140" cy="100" r="8" fill="url(#snakeGradient)" />
            <circle cx="143" cy="98" r="2" fill="white" />
          </svg>
        </div>

        {/* Text */}
        <h1 className="text-5xl md:text-7xl font-bold text-primary mb-4 text-balance">Local Lakefront</h1>
        <p className="text-xl md:text-2xl text-primary/80 mb-2 font-semibold">Your Waterfront, Perfected.</p>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
          Professional waterfront restoration, tree removal, and aquatic weed removal services
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a
            href="tel:863-215-9440"
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover-glow text-lg"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Phone size={20} />
            Call Now: 863-215-9440
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/10 transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown size={32} className="text-primary" />
        </div>
      </div>

      {/* Enhanced Animated Realistic Snake at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-28 overflow-hidden z-20">
        <svg
          viewBox="0 0 1200 120"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="heroSnakeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3d6b6b" />
              <stop offset="40%" stopColor="#2d5a5a" />
              <stop offset="70%" stopColor="#3d6b6b" />
              <stop offset="100%" stopColor="#1a3a3a" />
            </linearGradient>
            <filter id="heroSnakeShadow">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
              <feOffset dx="2" dy="4" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.4" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Main sinuous snake body - flowing across hero */}
          <g filter="url(#heroSnakeShadow)">
            {/* Body outline with organic curves */}
            <path
              d="M0 60 Q80 35 160 55 Q240 75 320 45 Q400 25 480 65 Q560 85 640 50 Q720 30 800 70 Q880 90 960 55 Q1040 35 1120 75 L1200 70 L1200 90 Q1040 65 960 75 Q880 100 800 85 Q720 60 640 75 Q560 105 480 85 Q400 50 320 70 Q240 95 160 75 Q80 55 0 80 Z"
              fill="url(#heroSnakeGrad)"
              opacity="0.9"
            />

            {/* Body texture details */}
            <path
              d="M0 65 Q80 40 160 60 Q240 80 320 50 Q400 30 480 70 Q560 90 640 55 Q720 35 800 75 Q880 95 960 60 Q1040 40 1120 80"
              stroke="currentColor"
              strokeWidth="1"
              className="text-primary/20"
              opacity="0.5"
            />

            {/* Head with detailed features */}
            <g className="animate-snake-head-sway" style={{ transformOrigin: "1140px 70px" }}>
              <ellipse cx="1140" cy="70" rx="12" ry="10" fill="url(#heroSnakeGrad)" opacity="0.98" />

              {/* Head texture lines */}
              <path d="M 1135 65 Q 1140 63 1145 65" stroke="currentColor" strokeWidth="0.6" className="text-primary/40" />
              <path d="M 1135 72 Q 1140 74 1145 72" stroke="currentColor" strokeWidth="0.6" className="text-primary/30" />

              {/* Dynamic eye with blink */}
              <g className="animate-snake-eye-blink">
                <circle cx="1148" cy="68" r="2" fill="currentColor" className="text-primary" />
                <circle cx="1148" cy="68" r="0.7" fill="white" />
              </g>

              {/* Mouth detail */}
              <path d="M 1152 72 Q 1154 74 1152 76" stroke="currentColor" strokeWidth="0.5" className="text-primary/70" />
            </g>

            {/* Tail with fluid motion */}
            <g className="animate-snake-tail-wag" style={{ transformOrigin: "0px 60px" }}>
              <path d="M 0 55 Q -15 45 -25 30 Q -30 20 -28 8" stroke="url(#heroSnakeGrad)" strokeWidth="4" opacity="0.8" />
              <path d="M 0 65 Q -10 58 -20 48" stroke="url(#heroSnakeGrad)" strokeWidth="2" opacity="0.5" />
            </g>
          </g>

          {/* Scale pattern texture overlay */}
          <g opacity="0.12">
            <circle cx="160" cy="55" r="1.5" fill="currentColor" className="text-primary" />
            <circle cx="240" cy="45" r="1.4" fill="currentColor" className="text-primary" />
            <circle cx="320" cy="60" r="1.5" fill="currentColor" className="text-primary" />
            <circle cx="400" cy="50" r="1.3" fill="currentColor" className="text-primary" />
            <circle cx="480" cy="65" r="1.5" fill="currentColor" className="text-primary" />
            <circle cx="560" cy="55" r="1.4" fill="currentColor" className="text-primary" />
            <circle cx="640" cy="60" r="1.5" fill="currentColor" className="text-primary" />
            <circle cx="720" cy="50" r="1.3" fill="currentColor" className="text-primary" />
            <circle cx="800" cy="70" r="1.5" fill="currentColor" className="text-primary" />
            <circle cx="880" cy="60" r="1.4" fill="currentColor" className="text-primary" />
            <circle cx="960" cy="65" r="1.5" fill="currentColor" className="text-primary" />
            <circle cx="1040" cy="55" r="1.3" fill="currentColor" className="text-primary" />
          </g>
        </svg>
      </div>
    </section>
  )
}

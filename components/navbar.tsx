"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"

interface NavbarProps {
  scrollY: number
}

export default function Navbar({ scrollY }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? "bg-background/95 backdrop-blur-md border-b border-primary/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 relative">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                <path
                  d="M30 40 Q40 30 50 35 Q60 40 65 50 Q70 60 60 70 Q50 75 40 70 Q30 65 25 55"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary"
                />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary">Local Lakefront</h1>
              <p className="text-xs text-muted-foreground">Waterfront Perfected</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#gallery" className="text-foreground hover:text-primary transition-colors">
              Gallery
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
            <a
              href="tel:863-215-9440"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover-glow"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-primary/20">
            <a href="#services" className="block text-foreground hover:text-primary transition-colors py-2">
              Services
            </a>
            <a href="#gallery" className="block text-foreground hover:text-primary transition-colors py-2">
              Gallery
            </a>
            <a href="#contact" className="block text-foreground hover:text-primary transition-colors py-2">
              Contact
            </a>
            <a
              href="tel:863-215-9440"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg w-fit"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>
        )}
      </div>

      {/* Decorative Realistic Snake on Navbar */}
      <div className="absolute top-3 right-16 w-20 h-10 hidden lg:block animate-snake-shadow-pulse">
        <svg viewBox="0 0 120 60" className="w-full h-full" fill="none" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="snakeBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2d5a5a" />
              <stop offset="30%" stopColor="#3d6b6b" />
              <stop offset="60%" stopColor="#2d5a5a" />
              <stop offset="100%" stopColor="#1a3a3a" />
            </linearGradient>
            <filter id="snakeShadow" x="-50%" y="-50%" width="200%" height="200%">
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

          {/* Snake body - coiled resting position */}
          <g filter="url(#snakeShadow)">
            {/* Main body coil */}
            <path d="M 15 40 Q 25 25 40 28 Q 50 30 55 42 Q 58 50 50 55 Q 40 58 30 52 Q 20 48 15 40"
              fill="url(#snakeBodyGrad)" opacity="0.95" />

            {/* Body texture lines */}
            <path d="M 20 38 Q 28 28 38 30" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" opacity="0.4" />
            <path d="M 18 42 Q 26 32 42 36" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" opacity="0.3" />
            <path d="M 22 48 Q 32 42 52 45" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" opacity="0.3" />

            {/* Head section with more detail */}
            <g className="animate-snake-head-sway" style={{ transformOrigin: "70px 20px" }}>
              <ellipse cx="70" cy="20" rx="8" ry="7" fill="url(#snakeBodyGrad)" opacity="0.98" />

              {/* Head texture detail */}
              <path d="M 68 18 Q 70 16 72 18" stroke="currentColor" strokeWidth="0.4" className="text-primary/40" />

              {/* Eye with blink effect */}
              <g className="animate-snake-eye-blink">
                <circle cx="73" cy="18" r="1.5" fill="currentColor" className="text-primary" />
                <circle cx="73" cy="18" r="0.5" fill="white" />
              </g>

              {/* Mouth detail */}
              <path d="M 75 22 Q 76 23 75 24" stroke="currentColor" strokeWidth="0.4" className="text-primary/60" />
            </g>

            {/* Tail section with subtle wag */}
            <g className="animate-snake-tail-wag" style={{ transformOrigin: "15px 40px" }}>
              <path d="M 15 40 Q 10 35 8 25" stroke="url(#snakeBodyGrad)" strokeWidth="2.5" opacity="0.85" />
              <path d="M 13 42 Q 8 37 6 28" stroke="url(#snakeBodyGrad)" strokeWidth="1.8" opacity="0.6" />
            </g>
          </g>

          {/* Subtle scale texture overlay */}
          <g opacity="0.15">
            <circle cx="25" cy="35" r="1.2" fill="currentColor" className="text-primary" />
            <circle cx="35" cy="32" r="1.1" fill="currentColor" className="text-primary" />
            <circle cx="45" cy="35" r="1.2" fill="currentColor" className="text-primary" />
            <circle cx="50" cy="45" r="1.1" fill="currentColor" className="text-primary" />
            <circle cx="65" cy="25" r="1" fill="currentColor" className="text-primary" />
          </g>
        </svg>
      </div>
    </nav>
  )
}

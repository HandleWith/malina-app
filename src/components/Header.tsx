"use client"

import { useState } from "react"
import { UiButton } from "@/components/ui"
import { Menu, X, Waves } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Waves className="h-8 w-8 text-primary wave-animation" />
            </div>
            <span className="text-2xl font-serif font-bold text-foreground">The Swim</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#classes" className="text-foreground hover:text-primary transition-colors">
              Занятия
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              О нас
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
              Отзывы
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Контакты
            </a>
            <UiButton className="bg-primary hover:bg-primary/90 text-primary-foreground">Записаться</UiButton>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card rounded-lg mt-2">
              <a
                href="#classes"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Занятия
              </a>
              <a
                href="#about"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                О нас
              </a>
              <a
                href="#testimonials"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Отзывы
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Контакты
              </a>
              <div className="px-3 py-2">
                <UiButton className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Записаться</UiButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

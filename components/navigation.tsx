"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="text-xl font-black font-mono">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {"<ED/>"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#projects"
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              Projects
            </Link>
            <Link
              href="#journey"
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              Journey
            </Link>
            <Link
              href="#skills"
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              Skills
            </Link>
            <Link
              href="#contact"
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-foreground hover:text-primary transition-colors p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="container mx-auto px-4 py-6 space-y-4 bg-background/95 backdrop-blur-xl border-b border-border/50">
          <Link
            href="#projects"
            onClick={closeMenu}
            className="block text-base font-semibold text-muted-foreground hover:text-primary transition-colors py-2"
          >
            Projects
          </Link>
          <Link
            href="#journey"
            onClick={closeMenu}
            className="block text-base font-semibold text-muted-foreground hover:text-primary transition-colors py-2"
          >
            Journey
          </Link>
          <Link
            href="#skills"
            onClick={closeMenu}
            className="block text-base font-semibold text-muted-foreground hover:text-primary transition-colors py-2"
          >
            Skills
          </Link>
          <Link
            href="#contact"
            onClick={closeMenu}
            className="block text-base font-semibold text-muted-foreground hover:text-primary transition-colors py-2"
          >
            Contact
          </Link>

        </div>
      </div>
    </nav>
  )
}

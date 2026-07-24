"use client"

import { Github, Linkedin, Mail, Twitter, Download, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Ebukahhh",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ebuka-david-40b79a281/",
    icon: Linkedin,
  },
  {
    label: "Twitter / X",
    href: "https://x.com/DavidDmenace",
    icon: Twitter,
  },
  {
    label: "Email",
    href: "mailto:ebukanwora@gmail.com",
    icon: Mail,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2349067123103",
    icon: MessageCircle,
    hoverClass: "hover:border-green-500/50 hover:text-green-400",
  },
]

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "0px" })

  return (
    <footer
      ref={ref}
      className="border-t border-border/50 bg-background/80 backdrop-blur-sm"
    >
      {/* ── Main 3-column section ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 md:px-6 lg:px-8 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* ── Col 1: Identity ───────────────────────────── */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-black font-mono">
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  {"<ED/>"}
                </span>
              </h2>
            </Link>
            <p className="text-sm font-semibold text-primary flex flex-wrap items-center gap-1.5">
              Web Developer
              <span className="text-muted-foreground/60">•</span>
              Technical Lead
              <span className="text-muted-foreground/60">•</span>
              <a
                href="https://www.flagiq.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors"
              >
                FlagIQ
              </a>
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Crafting pixel-perfect, accessible web experiences with modern
              JavaScript frameworks. Turning ideas into real, working products.
            </p>
          </div>

          {/* ── Col 2: Quick Links ────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Connect ────────────────────────────── */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Connect
            </h3>

            {/* Social icon grid */}
            <div className="flex flex-wrap gap-3">
              {socials.map(({ label, href, icon: Icon, hoverClass }) => (
                <motion.a
                  key={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex items-center justify-center w-10 h-10 rounded-lg bg-card/40 border border-border/50 hover:border-primary/50 hover:bg-card/70 text-muted-foreground hover:text-primary transition-all duration-200 ${hoverClass ?? ""}`}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>

            {/* Resume link */}
            <motion.a
              whileHover={{ x: 3 }}
              href="https://drive.google.com/file/d/1333UNaZpCc9pCxyODcnJu4rVUtIIAwNA/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group mt-1"
            >
              <Download className="h-3.5 w-3.5 group-hover:text-primary transition-colors" />
              View Resume
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom bar ────────────────────────────────────── */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-primary font-semibold">Ebuka David</span>.
            {" "}Built with Next.js &{" "}
            <span className="text-red-400">♥</span>
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <span className="text-primary font-semibold">Ebuka David</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

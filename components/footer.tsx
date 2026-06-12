"use client"

import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "0px" })

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 md:px-6 lg:px-8 py-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ebuka David.
            </p>
          </div>

          <div className="flex gap-4">
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/Ebukahhh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-card/30 border border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/ebuka-david-40b79a281/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-card/30 border border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://x.com/DavidDmenace"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-card/30 border border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:ebukanwora@gmail.com"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-card/30 border border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}

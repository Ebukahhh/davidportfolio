"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Mail } from "lucide-react"
import Link from "next/link"
import { Typewriter } from "@/components/typewriter"
import { motion } from "framer-motion"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  const infoItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl">
          {/* Left Column - Name and CTA */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 text-balance leading-[0.95] tracking-tight font-[family-name:var(--font-space-grotesk)]"
            >
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                <Typewriter text="Ebuka David" delay={150} />
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground/80 mb-8"
            >
              Frontend Developer
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl leading-relaxed"
            >
              Crafting pixel-perfect, accessible web experiences with modern JavaScript frameworks. Let's build something
              great together.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link href="#projects">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-base font-bold px-8 h-14 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:scale-105"
                >
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>

              <Link href="#contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary text-base font-bold px-8 h-14 transition-all hover:scale-105 bg-transparent"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Me
                </Button>
              </Link>

              <a href="https://drive.google.com/file/d/1333UNaZpCc9pCxyODcnJu4rVUtIIAwNA/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-accent/30 text-foreground hover:bg-accent/10 hover:border-accent text-base font-bold px-8 h-14 transition-all hover:scale-105 bg-transparent"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Resume
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Professional Info Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative backdrop-blur-xl bg-background/40 border border-primary/20 rounded-2xl p-8 shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:scale-[1.02]">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 }}
                className="space-y-6"
              >
                {/* Full Name */}
                <motion.div variants={infoItemVariants}>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Full Name</h3>
                  <p className="text-2xl font-bold text-foreground">Nwora Ebuka David</p>
                </motion.div>

                {/* Role */}
                <motion.div variants={infoItemVariants}>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Role</h3>
                  <p className="text-xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Web Developer & Payment Integration Specialist
                  </p>
                  <p className="text-sm font-semibold text-muted-foreground mt-1.5 flex items-center gap-1.5">
                    Technical Lead ·{" "}
                    <a
                      href="https://flagiq.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent font-bold hover:text-accent/80 transition-colors underline underline-offset-2 decoration-accent/40 hover:decoration-accent"
                    >
                      FlagIQ
                    </a>{" "}
                    <span className="text-muted-foreground/70 text-xs">— AI Agency</span>
                  </p>
                </motion.div>

                {/* Expertise */}
                <motion.div variants={infoItemVariants}>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {["React 18 & Next.js", "TypeScript", "Shopify Storefront API", "Tailwind CSS", "Git & Team Collaboration", "AI-Enhanced Development"].map((skill, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg text-sm font-medium text-foreground hover:bg-primary/20 hover:border-primary/30 transition-all duration-300 hover:scale-105"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Superpower */}
                <motion.div variants={infoItemVariants}>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Superpower</h3>
                  <p className="text-lg font-bold text-accent">Turning ideas into real, working products</p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}

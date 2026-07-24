"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Clock, ChevronDown } from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [showAll, setShowAll] = useState(false)

  const VISIBLE_COUNT = 4

  const projects = [
    {
      title: "DD-Styles E-Commerce Website",
      description:
        "Custom React/Vite storefront with sub-200ms transitions. Features a hardened Node/Express API proxying Shopify GraphQL for secure auth. Automated product sync using AI workflows.",
      tags: ["React 18", "Node.js", "Shopify API", "Paystack", "Framer Motion"],
      image: "/ddstyles-project.png",
      liveUrl: "https://www.ddstyles.com",
      githubUrl: "https://github.com/DDSTYLES/ddstyles-commerce",
    },
    {
      title: "Philux Interiors Official Website",
      description:
        "A professional portfolio and service platform for an interior design firm. It features curated galleries categorized into Hospitality, Residential, and Commercial sectors, providing a visual-heavy experience to showcase high-end design projects.",
      tags: ["HTML", "TypeScript", "Web3Forms"],
      image: "/philux-project.png",
      liveUrl: "https://www.philuxinteriors.com",
      githubUrl: "https://github.com/Ebukahhh/Philux",
    },
    {
      title: "Hustle Hub Vendor Portal",
      description:
        "A full-stack registration and payment automation portal designed for campus trade fairs. It handles vendor onboarding with conditional pricing logic for students versus external exhibitors and integrates automated payment processing for instant stand bookings.",
      tags: ["Next.js", "Supabase", "Paystack API"],
      image: "/hustlehub-project.png",
      liveUrl: "https://hustle-hub-six.vercel.app/",
      githubUrl: "https://github.com/Ebukahhh",
    },
    {
      title: "FGA School Management System",
      description:
        "Full-featured school website with comprehensive CMS for a Ghanaian educational institution. Built with React/TypeScript and Supabase backend for real-time content management.",
      tags: ["React 18", "TypeScript", "Supabase", "Tailwind CSS", "Vite"],
      image: "/fountaingate-project.png",
      liveUrl: "https://fountain-gate-academy-weld.vercel.app/",
      githubUrl: "https://github.com/Ebukahhh/Fountain-Gate-Academy",
    },
    {
      title: "MyGlucoPal",
      description:
        "A cross-platform mobile app for glucose analytics and reporting, built for both patients and medical professionals. Implements role-based access control for tailored patient/provider interfaces, plus an SOS system for emergency alerts and medical data sharing.",
      tags: ["Flutter", "Firebase Firestore"],
      image: "/myglucopal-project.png",
      status: "In Development",
      statusDate: "Oct 2025 – Present",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="projects" className="relative container mx-auto px-4 md:px-6 lg:px-8 py-32 overflow-hidden" ref={ref}>
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-black mb-16 text-balance"
        >
          Featured <span className="text-primary">Projects</span>
        </motion.h2>

        {/* First 4 projects — always visible */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.slice(0, VISIBLE_COUNT).map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card className="group overflow-hidden border-2 border-border/50 hover:border-primary/40 transition-all duration-300 bg-card/30 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/10 h-full">
                  <div className="relative h-56 overflow-hidden bg-muted/30">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.status ? (
                      <div className="flex items-center gap-3 pt-1">
                        <span className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 font-semibold border border-amber-500/25">
                          <Clock className="h-3.5 w-3.5" />
                          {project.status}
                        </span>
                        {project.statusDate && (
                          <span className="text-xs text-muted-foreground font-medium">
                            {project.statusDate}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex gap-3">
                        <Button
                          asChild
                          size="sm"
                          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                        >
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>

                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary font-semibold bg-transparent"
                        >
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </a>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Extra projects — revealed by Show More */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              key="extra-projects"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                {projects.slice(VISIBLE_COUNT).map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Card className="group overflow-hidden border-2 border-border/50 hover:border-primary/40 transition-all duration-300 bg-card/30 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/10 h-full">
                        <div className="relative h-56 overflow-hidden bg-muted/30">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold border border-primary/20"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {project.status ? (
                            <div className="flex items-center gap-3 pt-1">
                              <span className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 font-semibold border border-amber-500/25">
                                <Clock className="h-3.5 w-3.5" />
                                {project.status}
                              </span>
                              {project.statusDate && (
                                <span className="text-xs text-muted-foreground font-medium">
                                  {project.statusDate}
                                </span>
                              )}
                            </div>
                          ) : (
                            <div className="flex gap-3">
                              <Button
                                asChild
                                size="sm"
                                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                              >
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="mr-2 h-4 w-4" />
                                  Live Demo
                                </a>
                              </Button>

                              <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary font-semibold bg-transparent"
                              >
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="mr-2 h-4 w-4" />
                                  GitHub
                                </a>
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show More / Show Less toggle */}
        {projects.length > VISIBLE_COUNT && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center mt-12"
          >
            <Button
              onClick={() => setShowAll((prev) => !prev)}
              variant="outline"
              size="lg"
              className="border-2 border-primary/30 hover:bg-primary/10 hover:border-primary font-semibold px-8 h-12 bg-transparent gap-2 group"
            >
              {showAll ? "Show Less" : `Show More (${projects.length - VISIBLE_COUNT} more)`}
              <motion.span
                animate={{ rotate: showAll ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="inline-flex"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}

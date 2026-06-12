"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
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
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail, Twitter, MessageCircle, Loader2 } from "lucide-react"
import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { toast } from "sonner"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Using Web3Forms API
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Contact from ${formData.name}`,
        }),
      })

      const result = await response.json()

      if (result.success) {
        toast.success("Message sent successfully!", {
          description: "I'll get back to you as soon as possible.",
        })
        // Reset form
        setFormData({ name: "", email: "", message: "" })
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      toast.error("Failed to send message", {
        description: "Please try again or contact me directly via email.",
      })
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="contact" className="relative container mx-auto px-4 md:px-6 lg:px-8 py-32 overflow-hidden" ref={ref}>
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />

      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-black mb-8 text-balance text-center"
        >
          Let's <span className="text-primary">Connect</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-center mb-12 text-lg md:text-xl leading-relaxed"
        >
          Have a project in mind? Want to collaborate? Or just want to say hi? Drop me a message and I'll get back to
          you as soon as possible.
        </motion.p>

        <motion.form
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          onSubmit={handleSubmit}
          className="space-y-6 mb-12"
        >
          <motion.div variants={itemVariants}>
            <Input
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-card/30 backdrop-blur-sm border-2 border-border/50 hover:border-primary/30 focus:border-primary transition-colors h-14 text-base"
              required
              disabled={isSubmitting}
              minLength={2}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <Input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-card/30 backdrop-blur-sm border-2 border-border/50 hover:border-primary/30 focus:border-primary transition-colors h-14 text-base"
              required
              disabled={isSubmitting}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <Textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-card/30 backdrop-blur-sm border-2 border-border/50 hover:border-primary/30 focus:border-primary transition-colors min-h-40 text-base resize-none"
              required
              disabled={isSubmitting}
              minLength={10}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <motion.div whileHover={{ scale: isSubmitting ? 1 : 1.02 }} whileTap={{ scale: isSubmitting ? 1 : 0.98 }}>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 font-bold text-base h-14 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Mail className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </motion.div>
          </motion.div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">Or connect with me on</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <motion.a
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/Ebukahhh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-card/30 border-2 border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/ebuka-david-40b79a281/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-card/30 border-2 border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              href="https://x.com/DavidDmenace"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-card/30 border-2 border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:ebukanwora@gmail.com"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-card/30 border-2 border-border/50 hover:border-primary/50 hover:bg-card/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/2349067123103"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-card/30 border-2 border-border/50 hover:border-green-500/50 hover:bg-card/50 text-muted-foreground hover:text-green-500 transition-all"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-5 w-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

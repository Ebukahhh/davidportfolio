"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Skills() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const skillCategories = [
        {
            title: "Frontend Core",
            skills: [
                { name: "React 18", level: "Expert" },
                { name: "Next.js", level: "Expert" },
                { name: "TypeScript", level: "Advanced" },
                { name: "Tailwind CSS", level: "Expert" },
                { name: "HTML5", level: "Expert" },
            ],
        },
        {
            title: "Backend & API",
            skills: [
                { name: "Shopify Storefront API", level: "Advanced" },
                { name: "Paystack", level: "Advanced" },
                { name: "Supabase (Auth/RLS)", level: "Advanced" },
                { name: "Node.js", level: "Advanced" },
            ],
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.4,
            },
        },
    }

    return (
        <section id="skills" className="relative container mx-auto px-4 md:px-6 lg:px-8 py-32 overflow-hidden" ref={ref}>
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />

            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-7xl font-black mb-12 text-balance"
                >
                    Tech <span className="text-primary">Stack</span>
                </motion.h2>

                <div className="space-y-12">
                    {skillCategories.map((category, categoryIndex) => (
                        <div key={category.title}>
                            <motion.h3
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
                                className="text-2xl md:text-3xl font-bold mb-6 text-foreground/90"
                            >
                                {category.title}
                            </motion.h3>

                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                            >
                                {category.skills.map((skill) => (
                                    <motion.div
                                        key={skill.name}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        className="group p-6 rounded-xl bg-card/30 backdrop-blur-sm border-2 border-border/50 hover:border-primary/50 hover:bg-card/50 transition-all"
                                    >
                                        <div className="font-bold text-lg mb-1">{skill.name}</div>
                                        <div className="text-sm text-primary font-medium">{skill.level}</div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

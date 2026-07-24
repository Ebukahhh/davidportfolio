"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Journey() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const journeyItems = [
        {
            period: "Jan 2026 – Present",
            title: "Technical Lead",
            company: "FlagIQ",
            companyUrl: "https://www.flagiq.org",
            achievements: [
                "Lead the engineering of custom AI solutions — including AI Voice Agents, automation pipelines, and bespoke web applications — helping African businesses streamline operations and scale growth",
                "Architected and built TimoTimo, an agritech marketplace connecting Nigerian farmers directly with consumers, featuring automated order management and 24h logistics",
                "Developed automation pipelines and real-time analytics dashboards that eliminate manual data-entry and surface unified sales and performance insights for clients",
                "Delivered technical expertise for the Flag Skool AI Mastery Class — a structured bootcamp training professionals to build production-ready AI agents, chatbots, and workflow automations",
            ],
            isCurrent: true,
        },
        {
            period: "March 2024 – May 2024",
            title: "Frontend Engineering Intern",
            company: "INNGEN",
            achievements: [
                "Built a responsive clone of the Airbnb landing page, replicating complex UI components including the navigation bar and property grid",
                "Implemented modern CSS techniques (Flexbox/Grid) to ensure the layout was fully mobile-responsive",
                "Collaborated with the team to review code structure and adhere to industry best practices",
            ],
            certificateUrl: "/inngen-certificate.jpg",
        },
        {
            period: "Completed March 2025",
            title: "AI Career Essentials",
            company: "ALX",
            achievements: [
                "Completed a 6-week intensive on applying AI tools to real-world professional scenarios",
                "Earned a digital badge for demonstrating proficiency in AI-driven productivity and problem-solving",
            ],
            certificateUrl: "/alx-certificate.jpg",
            certificateLink: "https://intranet.alxswe.com/certificates/e68HXNPEFc",
            isAward: true,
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
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
            },
        },
    }

    return (
        <section id="journey" className="relative container mx-auto px-4 md:px-6 lg:px-8 py-32 overflow-hidden" ref={ref}>
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-7xl font-black mb-12 text-balance"
                >
                    My <span className="text-primary">Journey</span>
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="space-y-12 border-l-2 border-primary/30 pl-8 ml-2"
                >
                    {journeyItems.map((item, index) => (
                        <motion.div key={index} variants={itemVariants} className="relative">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={isInView ? { scale: 1 } : { scale: 0 }}
                                transition={{ delay: 0.2 + index * 0.2, duration: 0.3 }}
                                className={`absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background ${item.isCurrent ? "ring-2 ring-primary/40 ring-offset-1 ring-offset-background" : ""}`}
                                style={{ opacity: 1 - index * 0.15 }}
                            />

                            <div className="flex items-start justify-between gap-4 mb-3">
                                <div className="flex-1">
                                    <div className="text-sm text-primary font-bold mb-2 flex items-center gap-2">
                                        {item.isAward && <Award className="h-4 w-4" />}
                                        {item.period}
                                        {item.isCurrent && (
                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 font-bold tracking-wider uppercase">
                                                Current
                                            </span>
                                        )}
                                    </div>
                                    <div className="font-bold text-2xl mb-1">{item.title}</div>
                                    <div className="text-muted-foreground font-medium mb-3">
                                        {item.companyUrl ? (
                                            <a
                                                href={item.companyUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-accent hover:text-accent/80 transition-colors hover:underline underline-offset-2"
                                            >
                                                {item.company}
                                            </a>
                                        ) : (
                                            item.company
                                        )}
                                    </div>
                                </div>

                                {item.certificateUrl && (
                                    <Link href={item.certificateUrl} target="_blank">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="border-primary/30 hover:bg-primary/10 hover:border-primary text-sm font-semibold bg-transparent shrink-0"
                                        >
                                            <ExternalLink className="mr-2 h-3 w-3" />
                                            View Certificate
                                        </Button>
                                    </Link>
                                )}
                            </div>

                            {item.achievements && (
                                <ul className="space-y-2 mb-3">
                                    {item.achievements.map((achievement, idx) => (
                                        <li key={idx} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2">
                                            <span className="text-primary mt-1.5 shrink-0">•</span>
                                            <span>{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {item.certificateLink && (
                                <div className="mt-3">
                                    <a
                                        href={item.certificateLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                                    >
                                        Verify Certificate
                                        <ExternalLink className="h-3 w-3" />
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion"

interface Particle {
  id: number
  x: number
  y: number
  angle: number
  text: string
}

const XP_LABELS = ["+XP", "⚡", "+1", "✦", "★", "◆"]

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [particles, setParticles] = useState<Particle[]>([])
  const [prefersReduced, setPrefersReduced] = useState(false)
  const particleId = useRef(0)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Dot follows cursor instantly
  const dotX = useSpring(mouseX, { stiffness: 2000, damping: 100 })
  const dotY = useSpring(mouseY, { stiffness: 2000, damping: 100 })

  // Ring lags slightly for the magnetic trailing effect
  const ringX = useSpring(mouseX, { stiffness: 120, damping: 22 })
  const ringY = useSpring(mouseY, { stiffness: 120, damping: 22 })

  const spawnParticles = useCallback((x: number, y: number) => {
    const count = 5
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: ++particleId.current,
      x,
      y,
      angle: (360 / count) * i + Math.random() * 30,
      text: XP_LABELS[Math.floor(Math.random() * XP_LABELS.length)],
    }))
    setParticles((prev) => [...prev, ...newParticles])
    setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((n) => n.id === p.id))
      )
    }, 800)
  }, [])

  useEffect(() => {
    // Respect reduced motion preference
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      setPrefersReduced(true)
      return
    }

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const onEnter = () => setIsVisible(true)
    const onLeave = () => setIsVisible(false)

    const onMouseDown = (e: MouseEvent) => {
      setIsClicking(true)
      spawnParticles(e.clientX, e.clientY)
    }
    const onMouseUp = () => setIsClicking(false)

    // Detect hoverable interactive elements
    const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, [tabindex]"
    const onMouseOver = (e: MouseEvent) => {
      if ((e.target as Element).closest(INTERACTIVE)) setIsHovering(true)
    }
    const onMouseOut = (e: MouseEvent) => {
      if ((e.target as Element).closest(INTERACTIVE)) setIsHovering(false)
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseenter", onEnter)
    window.addEventListener("mouseleave", onLeave)
    window.addEventListener("mousedown", onMouseDown)
    window.addEventListener("mouseup", onMouseUp)
    window.addEventListener("mouseover", onMouseOver)
    window.addEventListener("mouseout", onMouseOut)

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseenter", onEnter)
      window.removeEventListener("mouseleave", onLeave)
      window.removeEventListener("mousedown", onMouseDown)
      window.removeEventListener("mouseup", onMouseUp)
      window.removeEventListener("mouseover", onMouseOver)
      window.removeEventListener("mouseout", onMouseOut)
    }
  }, [mouseX, mouseY, isVisible, spawnParticles])

  // Hide native cursor globally
  useEffect(() => {
    if (prefersReduced) return
    document.documentElement.style.cursor = "none"
    return () => {
      document.documentElement.style.cursor = ""
    }
  }, [prefersReduced])

  if (prefersReduced) return null

  return (
    <>
      {/* ── Trailing ring ─────────────────────────────────── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border-2"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: isHovering
            ? "oklch(0.7 0.12 200)"   // accent
            : "oklch(0.75 0.15 160)", // primary
          boxShadow: isHovering
            ? "0 0 12px 2px oklch(0.7 0.12 200 / 0.4)"
            : "0 0 10px 1px oklch(0.75 0.15 160 / 0.35)",
          opacity: isVisible ? 1 : 0,
          width: isHovering ? 44 : isClicking ? 24 : 36,
          height: isHovering ? 44 : isClicking ? 24 : 36,
          transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
        }}
      />

      {/* ── Inner dot (crosshair centre) ───────────────────── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
          width: isClicking ? 6 : 8,
          height: isClicking ? 6 : 8,
          backgroundColor: isHovering
            ? "oklch(0.7 0.12 200)"
            : "oklch(0.75 0.15 160)",
          boxShadow: isHovering
            ? "0 0 8px 3px oklch(0.7 0.12 200 / 0.7)"
            : "0 0 8px 3px oklch(0.75 0.15 160 / 0.7)",
          transition: "width 0.15s ease, height 0.15s ease, background-color 0.2s ease",
        }}
      />

      {/* ── Crosshair lines ────────────────────────────────── */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? (isHovering ? 0 : 0.45) : 0,
          transition: "opacity 0.2s ease",
        }}
      >
        {/* horizontal */}
        <div
          className="absolute"
          style={{
            width: 16,
            height: 1,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "oklch(0.75 0.15 160)",
          }}
        />
        {/* vertical */}
        <div
          className="absolute"
          style={{
            width: 1,
            height: 16,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "oklch(0.75 0.15 160)",
          }}
        />
      </motion.div>

      {/* ── Click particle bursts ──────────────────────────── */}
      <AnimatePresence>
        {particles.map((p) => {
          const rad = (p.angle * Math.PI) / 180
          const dist = 38 + Math.random() * 20
          const tx = Math.cos(rad) * dist
          const ty = Math.sin(rad) * dist
          return (
            <motion.div
              key={p.id}
              className="pointer-events-none fixed z-[9997] text-[10px] font-black select-none"
              style={{
                left: p.x,
                top: p.y,
                color: p.text === "⚡" || p.text === "★"
                  ? "oklch(0.7 0.12 200)"
                  : "oklch(0.75 0.15 160)",
                textShadow: "0 0 6px currentColor",
              }}
              initial={{ opacity: 1, x: "-50%", y: "-50%", scale: 1 }}
              animate={{
                opacity: 0,
                x: `calc(-50% + ${tx}px)`,
                y: `calc(-50% + ${ty}px)`,
                scale: 0.4,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {p.text}
            </motion.div>
          )
        })}
      </AnimatePresence>
    </>
  )
}

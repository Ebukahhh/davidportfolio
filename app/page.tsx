import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Journey } from "@/components/journey"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Projects />
      <Journey />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}

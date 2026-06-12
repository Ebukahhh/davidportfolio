import { Code2, Palette, Zap } from "lucide-react"

export function About() {
  const skills = [
    { name: "React", level: "Expert" },
    { name: "Next.js", level: "Expert" },
    { name: "TypeScript", level: "Advanced" },
    { name: "Tailwind CSS", level: "Expert" },
    { name: "Node.js", level: "Advanced" },
    { name: "PostgreSQL", level: "Intermediate" },
  ]

  return (
    <>
      <section id="about" className="relative container mx-auto px-4 md:px-6 lg:px-8 py-32 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />

        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black mb-12 text-balance">
            About <span className="text-primary">Me</span>
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate frontend developer who loves building beautiful, functional, and accessible web
              experiences. My work sits at the intersection of design and code — where creativity meets engineering.
            </p>
            <p>
              With a focus on <span className="text-foreground font-semibold">modern JavaScript frameworks</span> like
              React and Next.js, I specialize in creating performant, user-centric applications that solve real
              problems.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new web technologies, contributing to open source, or
              sharing what I've learned with the developer community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-colors">
              <Code2 className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Clean Code</h3>
              <p className="text-sm text-muted-foreground">Writing maintainable, scalable, and well-documented code</p>
            </div>

            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-colors">
              <Palette className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Design Minded</h3>
              <p className="text-sm text-muted-foreground">Pixel-perfect implementations with attention to detail</p>
            </div>

            <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-colors">
              <Zap className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Performance</h3>
              <p className="text-sm text-muted-foreground">Optimized, fast-loading experiences for all users</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative container mx-auto px-4 md:px-6 lg:px-8 py-32 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black mb-12 text-balance">
            Tech <span className="text-primary">Stack</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="group p-6 rounded-xl bg-card/30 backdrop-blur-sm border-2 border-border/50 hover:border-primary/50 hover:bg-card/50 transition-all hover:scale-105"
              >
                <div className="font-bold text-xl mb-1">{skill.name}</div>
                <div className="text-sm text-primary">{skill.level}</div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-8">Journey</h3>

            <div className="space-y-8 border-l-2 border-primary/30 pl-8 ml-2">
              <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                <div className="text-sm text-primary font-bold mb-2">2024 — Present</div>
                <div className="font-bold text-xl mb-1">Senior Frontend Engineer</div>
                <div className="text-muted-foreground mb-2">TechCorp</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Leading frontend development and accessibility initiatives for enterprise applications
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-primary/60 border-4 border-background" />
                <div className="text-sm text-primary font-bold mb-2">2021 — 2024</div>
                <div className="font-bold text-xl mb-1">Full Stack Developer</div>
                <div className="text-muted-foreground mb-2">StartupHub</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Built scalable web applications from concept to launch for various startups
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-primary/40 border-4 border-background" />
                <div className="text-sm text-primary font-bold mb-2">2019 — 2021</div>
                <div className="font-bold text-xl mb-1">Frontend Developer</div>
                <div className="text-muted-foreground mb-2">DigitalStudio</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Crafted responsive websites and interactive experiences for diverse clients
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

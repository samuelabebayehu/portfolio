"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, MapPin, Code2, Layers, GitBranch } from "lucide-react"

const stats = [
  { label: "years_experience", value: "3+" },
  { label: "projects_shipped", value: "10+" },
  { label: "technologies", value: "15+" },
  { label: "open_source", value: "active" },
]

const specializations = [
  { icon: <Layers className="w-3 h-3" />, label: "Full-Stack Web", detail: "React · Next.js · Spring Boot · Node.js" },
  { icon: <Code2 className="w-3 h-3" />, label: "Data & ETL", detail: "Python · MySQL · PostgreSQL · Apache Superset" },
  { icon: <GitBranch className="w-3 h-3" />, label: "DevOps", detail: "Docker · Git · Linux · Cloud Deployment" },
]

export default function About() {
  return (
    <section id="about" className="bg-muted/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center tracking-tight font-mono">
            <span className="text-primary">cat</span>
            <span className="text-white"> about.txt</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 font-mono"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="border border-primary/30 bg-black/50 p-4 text-center hover:border-primary transition-colors">
              <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="border-2 border-primary bg-black font-mono">
              <div className="bg-primary/10 border-b border-primary px-4 py-2 flex items-center justify-between">
                <span className="text-xs text-primary">~/.profile</span>
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                </div>
              </div>
              <div className="p-6">
                <div className="border border-primary/40 p-4 mb-5 text-center bg-primary/5">
                  <div className="text-5xl font-bold text-primary mb-1">SA</div>
                  <div className="text-xs text-muted-foreground">samuel_abebayehu.profile</div>
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between border-b border-primary/10 pb-2">
                    <span className="text-muted-foreground">NAME</span>
                    <span className="text-white">Samuel Abebayehu</span>
                  </div>
                  <div className="flex justify-between border-b border-primary/10 pb-2">
                    <span className="text-muted-foreground">ROLE</span>
                    <span className="text-primary">Software Developer</span>
                  </div>
                  <div className="flex justify-between border-b border-primary/10 pb-2">
                    <span className="text-muted-foreground">LOCATION</span>
                    <span className="text-white flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-primary" />
                      Addis Ababa, ET
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-primary/10 pb-2">
                    <span className="text-muted-foreground">STATUS</span>
                    <span className="text-green-500 flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      available
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">FOCUS</span>
                    <span className="text-white">Full-Stack, Cloud</span>
                  </div>
                </div>
                <div className="mt-6">
                  <Button asChild className="w-full rounded-none bg-primary text-black hover:bg-primary/80">
                    <a href="/cv.pdf" download="Samuel_Abebayehu_CV.pdf">
                      <Download className="mr-2 h-4 w-4" /> wget cv.pdf
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-6 font-mono"
          >
            <div className="border border-primary/20 bg-black/30 p-5">
              <div className="text-xs text-muted-foreground mb-3 border-b border-primary/10 pb-2">$ cat about.txt</div>
              <p className="text-sm leading-relaxed text-white/90 mb-4">
                I'm a full-stack software developer based in Addis Ababa, Ethiopia, focused on building
                production-grade web applications and scalable data infrastructure. I specialize in
                React/Next.js frontends and Spring Boot/Node.js backends, with hands-on experience
                deploying containerized services on cloud platforms.
              </p>
              <p className="text-sm leading-relaxed text-white/90 mb-4">
                I've built platforms connecting Ethiopian talent to global opportunities, and ETL pipelines
                powering healthcare EMR reporting across clinics in Sub-Saharan Africa. I care as much about
                well-designed system architecture as I do about polished user interfaces.
              </p>
              <p className="text-sm leading-relaxed text-white/90">
                When not shipping features, I contribute to open-source healthcare IT tooling and stay
                current with emerging technologies.
              </p>
            </div>

            <div className="border border-primary/20 bg-black/30 p-5">
              <div className="text-xs text-muted-foreground mb-3 border-b border-primary/10 pb-2">$ ls ~/specializations/</div>
              <div className="space-y-3 text-sm">
                {specializations.map((item) => (
                  <div key={item.label} className="flex items-start gap-3 group">
                    <span className="text-primary mt-0.5 flex-shrink-0">{item.icon}</span>
                    <div>
                      <span className="text-white group-hover:text-primary transition-colors">{item.label}</span>
                      <span className="text-muted-foreground ml-2 text-xs">{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

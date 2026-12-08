import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

interface Experience {
  hash: string
  branch?: string
  role: string
  company: string
  period: string
  stack: string[]
  highlights: string[]
}

const experiences: Experience[] = [
  {
    hash: "a3f7d21",
    branch: "HEAD -> main",
    role: "Full-Stack Developer & System Architect",
    company: "Yesera Technologies",
    period: "2023 — Present",
    stack: ["Next.js", "Spring Boot", "Keycloak", "Docker", "PostgreSQL"],
    highlights: [
      "Architected and built an Ethiopian Talent Marketplace connecting local professionals with global employers",
      "Implemented OAuth2/OIDC authentication via Keycloak identity provider across microservices",
      "Deployed and orchestrated containerized services on cloud infrastructure with Docker",
      "Designed scalable multi-tenant backend with Spring Boot REST APIs and PostgreSQL",
    ],
  },
  {
    hash: "b1c8e94",
    role: "Backend Developer & ETL Engineer",
    company: "OpenMRS / Healthcare IT",
    period: "2022 — 2023",
    stack: ["Java", "Python", "MySQL", "Shell", "Apache Superset"],
    highlights: [
      "Developed MambaETL — an open-source ETL reporting framework for OpenMRS healthcare EMR systems",
      "Designed pipelines processing thousands of patient records with configurable batch processing",
      "Built clinical data visualization dashboards with Apache Superset for healthcare reporting",
      "Contributed tooling now deployed across multiple EMR installations in Sub-Saharan Africa",
    ],
  },
  {
    hash: "c4d2f58",
    role: "Software Developer",
    company: "Client Engagement",
    period: "2021 — 2022",
    stack: ["Python", "PostgreSQL", "Ubuntu", "Cloud"],
    highlights: [
      "Designed and deployed a digital HR Management System replacing paper-based workflows",
      "Integrated biometric attendance tracking with automated payroll computation",
      "Deployed and maintained the system on cloud infrastructure with automated backups",
      "Reduced manual HR data processing time significantly through automation",
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center tracking-tight font-mono">
            <span className="text-primary">git log</span>
            <span className="text-white"> --all --graph</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto font-mono text-sm">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.hash}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-8 mb-10 last:mb-0"
            >
              {index < experiences.length - 1 && (
                <div className="absolute left-[11px] top-5 bottom-[-40px] w-0.5 bg-primary/30" />
              )}
              <div className="absolute left-[5px] top-1.5 w-4 h-4 bg-black border-2 border-primary rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
              </div>
              <div className="mb-2">
                <span className="text-yellow-500">commit {exp.hash}</span>
                {exp.branch && <span className="ml-2 text-primary">({exp.branch})</span>}
              </div>
              <div className="border border-primary/30 bg-black/60 hover:border-primary/60 transition-colors">
                <div className="border-b border-primary/20 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <span className="text-white font-bold">{exp.role}</span>
                    <span className="text-primary mx-2">@</span>
                    <span className="text-primary font-semibold">{exp.company}</span>
                  </div>
                  <span className="text-muted-foreground text-xs">{exp.period}</span>
                </div>
                <div className="px-4 pt-3 pb-1">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {exp.stack.map((tech) => (
                      <Badge key={tech} className="rounded-none text-xs bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-black">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <ul className="px-4 pb-4 space-y-1.5">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-0.5 flex-shrink-0 font-bold">+</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

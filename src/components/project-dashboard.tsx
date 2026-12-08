import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Terminal } from "lucide-react";

interface Project {
  id: string;
  name: string;
  version: string;
  status: "running" | "stopped" | "active";
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  logs: string[];
}

const projects: Project[] = [
  {
    id: "yesera",
    name: "yesera-marketplace",
    version: "v1.4.2",
    status: "running",
    description:
      "Full-stack Ethiopian Talent Marketplace connecting local professionals with global employers. Features role-based access via Keycloak, containerized microservices, and a Next.js frontend backed by Spring Boot REST APIs.",
    tags: ["Next.js", "Spring Boot", "Keycloak", "Docker", "PostgreSQL"],
    logs: [
      "[INFO] Keycloak realm 'yesera' connected — OIDC tokens validated",
      "[INFO] 847 active professional profiles loaded",
      "[SUCCESS] Job matching engine: 23 new pairings this session",
      "[INFO] Docker Compose: 5 services healthy",
    ],
  },
  {
    id: "mamba-etl",
    name: "mamba-etl",
    version: "v2.1.0",
    status: "running",
    description:
      "Open-source ETL reporting framework for OpenMRS healthcare EMR systems used across Sub-Saharan Africa. Flattens complex EAV data into fast analytical reporting tables.",
    tags: ["Java", "Python", "MySQL", "Apache Superset", "OpenMRS"],
    repoUrl: "https://github.com/samuelabebayehu/mamba-etl",
    logs: [
      "[INFO] ETL pipeline initialized — schema version 2.1.0",
      "[SUCCESS] Transform complete: 12,847 records flattened to reporting schema",
      "[INFO] Apache Superset dashboards: 14 charts refreshed",
      "[INFO] Deployed across 11 clinics in Sub-Saharan Africa",
    ],
  },
  {
    id: "hr-system",
    name: "hr-management-system",
    version: "v1.0.3",
    status: "active",
    description:
      "Digital HR Management System replacing paper-based workflows with biometric attendance tracking, automated payroll calculations, and cloud-hosted reporting for 200+ employee organizations.",
    tags: ["Python", "PostgreSQL", "Ubuntu", "Cloud", "Biometric"],
    logs: [
      "[INFO] Biometric device sync: 212 employee records updated",
      "[SUCCESS] Payroll calculation complete — 212 employees processed",
      "[INFO] Cloud deployment: uptime 99.7% (last 90 days)",
      "[INFO] Manual processing time reduced by ~80%",
    ],
  },
  {
    id: "weather-dash",
    name: "weather-dashboard",
    version: "v1.2.0",
    status: "running",
    description:
      "Real-time weather visualization dashboard consuming the OpenWeather API. Displays 7-day forecasts, humidity trends, and location-based alerts with an animated UI.",
    tags: ["React", "TypeScript", "OpenWeather API", "Chart.js"],
    repoUrl: "https://github.com/samuelabebayehu/weather-dashboard",
    logs: [
      "[INFO] OpenWeather API: connection established",
      "[SUCCESS] Forecast data refreshed — 7-day outlook loaded",
      "[INFO] Location: Addis Ababa, ET — 23°C, partly cloudy",
    ],
  },
  {
    id: "portfolio-v2",
    name: "portfolio-v2",
    version: "v2.0.0",
    status: "running",
    description:
      "This portfolio — a terminal-themed SPA built with React, TypeScript, and Tailwind CSS. Features an interactive bash-like terminal, animated sections, and a systemctl-inspired project dashboard.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    repoUrl: "https://github.com/samuelabebayehu/portfolio",
    logs: [
      "[INFO] Vite build: 0 errors, 0 warnings",
      "[SUCCESS] Terminal emulator: interactive shell ready",
      "[INFO] Framer Motion: 6 animated sections mounted",
      "[INFO] Deployment: GitHub Pages — live",
    ],
  },
];

const statusColors = {
  running: "text-green-500",
  active: "text-yellow-500",
  stopped: "text-red-500",
};

const statusDots = {
  running: "bg-green-500",
  active: "bg-yellow-500",
  stopped: "bg-red-500",
};

export default function ProjectDashboard() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [displayedLogs, setDisplayedLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    setDisplayedLogs([]);
    setLogIndex(0);
  }, [selectedProject]);

  useEffect(() => {
    if (logIndex < selectedProject.logs.length) {
      const timer = setTimeout(() => {
        setDisplayedLogs((prev) => [...prev, selectedProject.logs[logIndex]]);
        setLogIndex((prev) => prev + 1);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [logIndex, selectedProject]);

  return (
    <section id="projects">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center tracking-tight font-mono">
            <span className="text-primary">systemctl</span>
            <span className="text-white"> status projects</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 font-mono">
          <div className="lg:col-span-1 space-y-2">
            {projects.map((project) => (
              <motion.button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`w-full text-left p-3 border transition-all ${
                  selectedProject.id === project.id
                    ? "border-primary bg-primary/10"
                    : "border-primary/20 hover:border-primary/50 bg-black/30"
                }`}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-white truncate">{project.name}</span>
                  <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">{project.version}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDots[project.status]} ${project.status === "running" ? "animate-pulse" : ""}`} />
                  <span className={`text-xs ${statusColors[project.status]}`}>{project.status}</span>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border border-primary/40 bg-black/50 p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-primary">{selectedProject.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`w-2 h-2 rounded-full ${statusDots[selectedProject.status]} ${selectedProject.status === "running" ? "animate-pulse" : ""}`} />
                    <span className={`text-sm ${statusColors[selectedProject.status]}`}>
                      {selectedProject.status} ({selectedProject.version})
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {selectedProject.repoUrl && (
                    <Button variant="outline" size="sm" asChild className="rounded-none h-7">
                      <a href={selectedProject.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3 w-3 mr-1" /> Code
                      </a>
                    </Button>
                  )}
                  {selectedProject.demoUrl && (
                    <Button size="sm" asChild className="rounded-none h-7">
                      <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-1" /> Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              <p className="text-sm text-white/80 leading-relaxed mb-4">{selectedProject.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {selectedProject.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-none text-xs font-mono border-primary/40 text-primary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="border border-primary/20 bg-black p-3">
                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-primary/10">
                  <Terminal className="h-3 w-3 text-primary" />
                  <span className="text-xs text-muted-foreground">journalctl -u {selectedProject.name} --no-pager</span>
                </div>
                <div className="space-y-1 min-h-[80px]">
                  {displayedLogs.map((log, i) => (
                    <div key={i} className="text-xs text-primary/70 font-mono">
                      {log}
                    </div>
                  ))}
                  {displayedLogs.length < selectedProject.logs.length && (
                    <span className="inline-block w-2 h-3 bg-primary animate-pulse" />
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

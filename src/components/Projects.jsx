import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Server,
  Activity,
  Cpu,
  Terminal,
  Layers,
  Sparkles,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: "linux-fleet",
    title: "Linux Fleet Management Platform",
    category: "Full Stack",
    badge: "Flagship System",
    status: "Production Ready",
    icon: Server,
    color: "from-blue-500 to-cyan-500",
    description:
      "A centralized infrastructure management and remote orchestration suite for Linux environments. Delivers real-time server telemetry, automated script execution, and multi-node status visualization.",
    architecture: [
      "Integrated Prometheus Node Exporter pipelines to stream live CPU, RAM, disk I/O, and socket metrics at sub-second granularity.",
      "Engineered asynchronous backend microservices using FastAPI, Python, and PostgreSQL for robust host registration and command queues.",
      "Built a high-performance React dashboard with responsive health monitoring tables, alert triggers, and interactive log viewers.",
    ],
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "Docker",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
      "Linux CLI",
    ],
    github: "https://github.com/Akshumalkar",
    demo: "#",
  },
  {
    id: "infra-monitoring",
    title: "Cloud-Native Infrastructure & Observability Hub",
    category: "DevOps",
    badge: "Cloud Telemetry",
    status: "Active Architecture",
    icon: Activity,
    color: "from-cyan-500 to-emerald-500",
    description:
      "Enterprise observability dashboard that aggregates multi-server system metrics, container performance, and automated threshold alerts into customized Grafana dashboards.",
    architecture: [
      "Orchestrated Docker containerized monitoring stacks with custom Prometheus alertmanager rule sets for proactive error escalation.",
      "Configured Grafana multi-panel dashboards visualizing network ingress/egress, JVM/process threads, and filesystem saturation.",
      "Developed lightweight FastAPI telemetry collectors to ingest edge node health pings and route status notifications.",
    ],
    technologies: [
      "Prometheus",
      "Grafana",
      "Docker",
      "FastAPI",
      "Linux Sysadmin",
      "Shell Scripting",
      "Alertmanager",
    ],
    github: "https://github.com/Akshumalkar",
    demo: "#",
  },
  {
    id: "ai-code-review",
    title: "AI Code Review & Quality Assistant",
    category: "AI",
    badge: "Intelligent Tooling",
    status: "Active Deployment",
    icon: Sparkles,
    color: "from-indigo-500 to-purple-600",
    description:
      "Automated code review and static analysis engine combining AST parsing with LLM inference to detect vulnerabilities, performance bottlenecks, and adherence to clean code standards.",
    architecture: [
      "Integrated high-throughput Groq LLaMA models to conduct contextual code diff analysis and output structured review JSON.",
      "Engineered prompt chains and Pydantic validation schemas to minimize hallucinations and enforce deterministic output formatting.",
      "Provided actionable remediation diffs, complexity scores, and automated test-case suggestions for uploaded codebases.",
    ],
    technologies: [
      "Python",
      "Groq API",
      "Pydantic",
      "FastAPI",
      "NLP",
      "React",
      "Tailwind CSS",
    ],
    github: "https://github.com/Akshumalkar",
    demo: "#",
  },
  {
    id: "cicd-engine",
    title: "Automated CI/CD Deployment Pipeline Engine",
    category: "DevOps",
    badge: "Automation Pipeline",
    status: "Pipeline Architecture",
    icon: Cpu,
    color: "from-purple-500 to-pink-500",
    description:
      "End-to-end continuous integration and delivery architecture utilizing GitHub Actions, multi-stage Docker builds, and zero-downtime release automation.",
    architecture: [
      "Automated multi-stage Docker containerization cutting image footprint by 65% via Alpine base layers.",
      "Implemented comprehensive linting, unit testing, and vulnerability image scanning gates prior to container registry publishing.",
      "Configured automated deployment triggers and rollback safety mechanisms for production release environments.",
    ],
    technologies: [
      "GitHub Actions",
      "Docker",
      "Bash / Shell",
      "Nginx",
      "Linux",
      "Security Linting",
    ],
    github: "https://github.com/Akshumalkar",
    demo: "#",
  },
];

const filters = ["All", "Full Stack", "DevOps", "AI"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>04. FEATURED SYSTEMS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Featured Projects & Architectures
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Explore production-grade full-stack platforms, observability stacks, and automated pipelines.
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
              activeFilter === filter
                ? "bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 scale-105"
                : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
            }`}
          >
            {filter.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-panel rounded-3xl border border-slate-800/80 overflow-hidden flex flex-col justify-between glass-panel-hover"
              >
                {/* Top Banner with Icon & Badges */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-[11px] font-mono text-cyan-300">
                        {project.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[11px] font-mono text-emerald-400">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Architecture Points */}
                  <div className="space-y-2.5 border-t border-slate-800/80 pt-4 mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold block mb-2">
                      Key Technical Architecture:
                    </span>
                    {project.architecture.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="px-6 sm:px-8 py-4 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>

                  {project.demo !== "#" ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition shadow-md shadow-cyan-500/20"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800/80 hover:text-cyan-300 hover:bg-slate-700 transition"
                    >
                      <span>Explore Source</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
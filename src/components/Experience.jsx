import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle, Terminal, Cpu, Network } from "lucide-react";

const experiences = [
  {
    role: "Web Developer & Network Testing Intern",
    company: "IT-NetworkZ Solution Pvt. Ltd.",
    location: "Nagpur, India (Hybrid)",
    duration: "Feb 2026 – Apr 2026",
    badge: "Industry Internship",
    category: "Full Stack & Networks",
    description:
      "Contributed to full-stack web application development, network protocol performance testing, and deployment verification for client-facing software systems.",
    highlights: [
      "Engineered dynamic, mobile-responsive web UI components utilizing modern JavaScript frameworks and styling pipelines.",
      "Conducted structured network testing and packet/latency verification across local network topologies to identify transmission bottlenecks.",
      "Collaborated with senior engineers on Linux server deployments, local environment staging, and API validation tests.",
      "Documented software troubleshooting workflows and established testing checklist procedures that reduced onboarding turnaround.",
    ],
    technologies: ["JavaScript (ES6+)", "HTML5/CSS3", "Network Testing", "Linux CLI", "REST APIs", "Git"],
  },
  {
    role: "Full Stack & DevOps Engineering Projects",
    company: "Independent & Open Source Systems",
    location: "Jalgaon / Remote",
    duration: "2024 – Present",
    badge: "Systems Architecture",
    category: "DevOps & Backend",
    description:
      "Designed and deployed production-grade infrastructure management tools, telemetry monitoring pipelines, and full-stack web applications.",
    highlights: [
      "Architected a centralized Linux Fleet Management platform integrating Prometheus metrics exporters and Grafana monitoring panels.",
      "Developed high-throughput asynchronous REST APIs using FastAPI and PostgreSQL with strict Pydantic validation models.",
      "Created containerized Docker multi-stage build workflows with automated GitHub Actions CI/CD pipelines.",
    ],
    technologies: ["FastAPI", "Python", "Docker", "Prometheus", "Grafana", "PostgreSQL", "React", "Linux"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>03. CAREER TIMELINE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Industry & Project Experience
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Hands-on software development, network diagnostic testing, and systems architecture.
        </p>
      </motion.div>

      {/* Timeline List */}
      <div className="relative border-l border-slate-800 ml-4 sm:ml-8 space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative pl-8 sm:pl-10 group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* Glowing Timeline Marker Node */}
            <div className="absolute -left-3.5 top-1.5 w-7 h-7 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] group-hover:scale-110 transition-transform">
              <Briefcase className="w-3.5 h-3.5" />
            </div>

            {/* Experience Glass Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800/80 glass-panel-hover">
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-[11px] font-mono text-cyan-300">
                      {exp.badge}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-[11px] font-mono text-slate-400">
                      {exp.category}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-semibold text-cyan-400 mt-1">
                    {exp.company}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {exp.description}
              </p>

              {/* Highlights List */}
              <div className="space-y-2.5 mb-6 border-t border-slate-800/80 pt-4">
                {exp.highlights.map((point, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

              {/* Technologies Pills */}
              <div className="flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
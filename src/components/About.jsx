import { motion } from "framer-motion";
import { Code2, Server, Cpu, CheckCircle2, Shield, Rocket } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack Web Engineering",
    color: "from-cyan-500 to-blue-600",
    description:
      "Crafting performant client-side experiences with React and Tailwind CSS, coupled with high-throughput backend APIs built in FastAPI and Node.js.",
    points: [
      "Modular Component Architectures",
      "Asynchronous REST & WebSocket APIs",
      "Type-Safe Schemas & Database ORMs",
    ],
  },
  {
    icon: Server,
    title: "DevOps & Cloud Automation",
    color: "from-blue-500 to-indigo-600",
    description:
      "Designing automated containerized delivery workflows, GitOps pipelines, and reproducible environment deployments.",
    points: [
      "Docker Multi-Stage Containerization",
      "GitHub Actions CI/CD Automation",
      "Automated Testing & Build Verification",
    ],
  },
  {
    icon: Cpu,
    title: "Linux & Systems Observability",
    color: "from-indigo-500 to-purple-600",
    description:
      "Managing Linux fleet environments with real-time telemetry, Prometheus exporters, and Grafana performance visualization.",
    points: [
      "Linux Kernel & Service Administration",
      "Prometheus Metrics & Dynamic Alerting",
      "Grafana Telemetry & Log Monitoring",
    ],
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>01. BACKGROUND & PHILOSOPHY</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Systems-First Engineering
        </h2>
        <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
          I bridge the gap between frontend user experience, backend logic, and production-grade infrastructure.
        </p>
      </motion.div>

      {/* Main Narrative Card */}
      <motion.div
        className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800/80 mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4 text-slate-300 text-base leading-relaxed">
            <p>
              I am a final-year Computer Science and Engineering student at
              <strong className="text-white font-semibold"> Rashtrasant Tukadoji Maharaj Nagpur University</strong> (Graduating 2026),
              with a deep focus on full-stack architecture, DevOps workflows, and Linux infrastructure management.
            </p>
            <p>
              During my industry internship at <strong className="text-cyan-400 font-semibold">IT-NetworkZ Solution Pvt. Ltd.</strong>,
              I worked across web development and network testing, building responsive web interfaces, diagnosing protocol bottlenecks,
              and streamlining deployment routines.
            </p>
            <p>
              I approach software engineering as an end-to-end discipline: from writing clean, maintainable application code to containerizing services,
              orchestrating CI/CD pipelines, and ensuring 24/7 observability with Prometheus and Grafana.
            </p>
          </div>

          <div className="lg:col-span-4 bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Fast Facts
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Location</span>
                <span className="font-semibold text-white">Jalgaon / Pune, India</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Education</span>
                <span className="font-semibold text-white">B.E. CSE (CGPA 7.87)</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Core Stack</span>
                <span className="font-semibold text-cyan-300">React · FastAPI · Docker</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Specialization</span>
                <span className="font-semibold text-emerald-400">DevOps & Full Stack</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3 Core Pillars */}
      <div className="grid md:grid-cols-3 gap-6">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              className="glass-panel p-7 rounded-2xl border border-slate-800/80 glass-panel-hover flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center text-white mb-6 shadow-lg`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                {pillar.points.map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default About;
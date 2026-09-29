import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-scroll";
import {
  Sparkles,
  FileDown,
  ArrowRight,
  Terminal,
  Server,
  Layers,
  Activity,
  Cpu,
  ShieldCheck,
} from "lucide-react";

const stats = [
  { value: "1+", label: "Year Industry Experience", detail: "Web Dev & Network QA" },
  { value: "10+", label: "Systems & Projects", detail: "Full Stack & DevOps" },
  { value: "180+", label: "Problems & Commits", detail: "Algorithms & Git Repos" },
  { value: "99.9%", label: "Uptime & Observability", detail: "Prometheus & Grafana" },
];

const techPills = [
  "React",
  "FastAPI",
  "Python",
  "Docker",
  "Linux",
  "PostgreSQL",
  "Prometheus",
  "CI/CD",
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center overflow-hidden bg-cyber-grid"
    >
      {/* Ambient background glows */}
      <div className="glow-mesh bg-cyan-500 top-10 left-1/4" />
      <div className="glow-mesh bg-blue-600 bottom-10 right-1/4" />
      <div className="glow-mesh bg-indigo-500 top-1/2 left-2/3" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Content */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 shadow-inner mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono text-emerald-400 font-medium tracking-wide">
                Available for Full-Time Roles & Opportunities
              </span>
            </div>

            {/* Name & Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                Akshay Malkar
              </span>
            </h1>

            {/* Dynamic Typewriter Subheading */}
            <div className="flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 mb-6 font-heading min-h-[44px]">
              <span className="text-cyan-400">&gt;</span>
              <Typewriter
                words={[
                  "Full Stack Developer",
                  "DevOps & Cloud Engineer",
                  "Linux System Administrator",
                  "High-Performance Backend Engineer",
                ]}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={1800}
              />
            </div>

            {/* Comprehensive Engineering Bio */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mb-8">
              Engineering end-to-end full-stack applications, resilient Linux infrastructure,
              automated CI/CD delivery pipelines, and real-time observability platforms.
              Dedicated to performance optimization, rock-solid reliability, and clean system design.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Link
                to="projects"
                smooth={true}
                offset={-80}
                duration={500}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore Systems</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="/resume.pdf"
                download
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 glass-button hover:text-white transition-all duration-300 hover:-translate-y-0.5"
              >
                <FileDown className="w-4 h-4 text-cyan-400" />
                <span>Resume / CV</span>
              </a>

              <Link
                to="contact"
                smooth={true}
                offset={-80}
                duration={500}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 border border-slate-800 transition cursor-pointer"
              >
                <span>Get In Touch</span>
              </Link>
            </div>

            {/* Tech Badges Row */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-slate-400 mr-2 uppercase tracking-wider">
                Core Stack:
              </span>
              {techPills.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Hero Visual / Interactive Engineering Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative w-full max-w-md">
              {/* Outer Decorative Glow Ring */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 opacity-30 blur-xl group-hover:opacity-50 transition duration-1000"></div>

              {/* Main Interactive Terminal Window */}
              <div className="relative glass-panel rounded-2xl overflow-hidden border border-slate-800">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="text-xs font-mono text-slate-400 ml-2">akshay@infrastructure:~</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800/80 text-[10px] font-mono text-cyan-400">
                    <Activity className="w-3 h-3 animate-pulse" />
                    <span>SYSTEM LIVE</span>
                  </div>
                </div>

                {/* Terminal Body Content */}
                <div className="p-6 font-mono text-xs space-y-4 text-slate-300">
                  <div>
                    <span className="text-cyan-400">$ </span>
                    <span className="text-slate-100 font-semibold">whoami</span>
                    <p className="mt-1 text-slate-400 leading-relaxed">
                      Akshay Malkar | BE Computer Science (2026) | Full Stack & Cloud Infrastructure Engineer
                    </p>
                  </div>

                  <div className="border-t border-slate-800/80 pt-3">
                    <span className="text-cyan-400">$ </span>
                    <span className="text-slate-100 font-semibold">cat ./architecture_focus.json</span>
                    <div className="mt-2 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800/80 text-[11px] leading-relaxed">
                      <p className="text-purple-400">&#123;</p>
                      <p className="pl-4 text-slate-300">
                        <span className="text-blue-400">"frontend"</span>: <span className="text-emerald-300">"React, Vite, Tailwind CSS"</span>,
                      </p>
                      <p className="pl-4 text-slate-300">
                        <span className="text-blue-400">"backend"</span>: <span className="text-emerald-300">"FastAPI, Python, Node.js"</span>,
                      </p>
                      <p className="pl-4 text-slate-300">
                        <span className="text-blue-400">"devops"</span>: <span className="text-emerald-300">"Docker, Linux, Prometheus, Grafana"</span>,
                      </p>
                      <p className="pl-4 text-slate-300">
                        <span className="text-blue-400">"mindset"</span>: <span className="text-amber-300">"High Availability & Clean Code"</span>
                      </p>
                      <p className="text-purple-400">&#125;</p>
                    </div>
                  </div>

                  <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <Server className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Telemetry: Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Status: All Healthy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* High-Impact Stat Metrics Strip */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-slate-800/80"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-panel p-5 rounded-2xl border border-slate-800/80 hover:border-cyan-500/30 transition-all group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-heading mb-1 group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-200">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code,
  Server,
  Layers,
  Cpu,
  Database,
  Terminal,
  Activity,
  GitBranch,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiGrafana,
  SiPrometheus,
  SiTailwindcss,
  SiPostman,
  SiVite,
  SiNginx,
  SiCplusplus,
} from "react-icons/si";

const skillCategories = [
  {
    id: "languages",
    title: "Programming & Core",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Python", icon: <FaPython className="text-yellow-400" />, level: "Advanced" },
      { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-yellow-300" />, level: "Advanced" },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-400" />, level: "Intermediate" },
      { name: "C / C++", icon: <SiCplusplus className="text-indigo-400" />, level: "Proficient" },
      { name: "Bash & Shell Scripting", icon: <Terminal className="w-4 h-4 text-emerald-400" />, level: "Advanced" },
      { name: "SQL", icon: <Database className="w-4 h-4 text-cyan-400" />, level: "Advanced" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    icon: Server,
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "FastAPI", icon: <SiFastapi className="text-teal-400" />, level: "Advanced" },
      { name: "Node.js / Express", icon: <FaNodeJs className="text-green-500" />, level: "Advanced" },
      { name: "RESTful API Design", icon: <Server className="w-4 h-4 text-blue-400" />, level: "Advanced" },
      { name: "Pydantic Schemas", icon: <ShieldCheck className="w-4 h-4 text-amber-400" />, level: "Advanced" },
      { name: "Authentication & JWT", icon: <ShieldCheck className="w-4 h-4 text-cyan-400" />, level: "Proficient" },
      { name: "Microservices Architecture", icon: <Layers className="w-4 h-4 text-indigo-400" />, level: "Proficient" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: Layers,
    color: "from-cyan-500 to-blue-500",
    skills: [
      { name: "React.js", icon: <FaReact className="text-cyan-400" />, level: "Advanced" },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-300" />, level: "Advanced" },
      { name: "Vite Bundler", icon: <SiVite className="text-purple-400" />, level: "Advanced" },
      { name: "HTML5 / Semantic Web", icon: <FaHtml5 className="text-orange-500" />, level: "Expert" },
      { name: "CSS3 / Modern Layouts", icon: <FaCss3Alt className="text-blue-500" />, level: "Expert" },
      { name: "Responsive UI / UX", icon: <Layers className="w-4 h-4 text-pink-400" />, level: "Advanced" },
    ],
  },
  {
    id: "devops",
    title: "DevOps, Cloud & Linux",
    icon: Cpu,
    color: "from-indigo-500 to-purple-600",
    skills: [
      { name: "Docker Containerization", icon: <FaDocker className="text-blue-400" />, level: "Advanced" },
      { name: "Linux System Administration", icon: <FaLinux className="text-amber-300" />, level: "Advanced" },
      { name: "Prometheus Monitoring", icon: <SiPrometheus className="text-orange-500" />, level: "Proficient" },
      { name: "Grafana Dashboards", icon: <SiGrafana className="text-orange-400" />, level: "Proficient" },
      { name: "CI / CD Pipelines (Actions)", icon: <GitBranch className="w-4 h-4 text-purple-400" />, level: "Proficient" },
      { name: "Nginx Reverse Proxy", icon: <SiNginx className="text-emerald-400" />, level: "Proficient" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Storage",
    icon: Database,
    color: "from-teal-500 to-cyan-600",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" />, level: "Advanced" },
      { name: "MySQL", icon: <SiMysql className="text-blue-500" />, level: "Advanced" },
      { name: "Schema Design & Indexing", icon: <Database className="w-4 h-4 text-emerald-400" />, level: "Advanced" },
      { name: "Query Optimization", icon: <Activity className="w-4 h-4 text-cyan-400" />, level: "Proficient" },
    ],
  },
  {
    id: "tools",
    title: "Workflow & Developer Tools",
    icon: Terminal,
    color: "from-amber-500 to-orange-600",
    skills: [
      { name: "Git & Version Control", icon: <FaGitAlt className="text-orange-500" />, level: "Expert" },
      { name: "GitHub Workflows", icon: <FaGithub className="text-slate-200" />, level: "Advanced" },
      { name: "Postman API Suite", icon: <SiPostman className="text-orange-400" />, level: "Advanced" },
      { name: "Linux CLI & Systemd", icon: <Terminal className="w-4 h-4 text-slate-300" />, level: "Expert" },
    ],
  },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const displayedCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>02. TECHNICAL ARSENAL</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Skills & Technologies
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Production-proven languages, frameworks, containerization tools, and observability suites.
        </p>
      </motion.div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
            activeCategory === "all"
              ? "bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25"
              : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
          }`}
        >
          ALL CATEGORIES
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              activeCategory === cat.id
                ? "bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25"
                : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
            }`}
          >
            {cat.title.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedCategories.map((category, index) => {
          const CategoryIcon = category.icon;
          return (
            <motion.div
              key={category.id}
              className="glass-panel p-6 rounded-2xl border border-slate-800/80 glass-panel-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white shadow-md`}
                >
                  <CategoryIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {category.title}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    {category.skills.length} core tools
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-850 transition-all duration-200 group"
                  >
                    <div className="text-base group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {skill.level}
                      </span>
                    </div>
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

export default Skills;
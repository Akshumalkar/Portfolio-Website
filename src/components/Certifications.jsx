import { motion } from "framer-motion";
import { Award, ShieldCheck, CheckCircle2, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Technohackes Pvt. Ltd.",
    category: "Full Stack & Web",
    date: "Completed",
    skills: ["React", "JavaScript", "Node.js", "REST APIs", "Modern CSS"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Python Programming & Software Engineering",
    issuer: "Certification Authority",
    category: "Software Development",
    date: "Completed",
    skills: ["Python 3", "Data Structures", "OOP", "File I/O", "Algorithms"],
    color: "from-yellow-500 to-amber-600",
  },
  {
    title: "Linux System Administration & Shell Scripting",
    issuer: "Certification Authority",
    category: "Systems & Infrastructure",
    date: "Completed",
    skills: ["Linux CLI", "Systemd Services", "Bash Scripting", "Networking"],
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "DevOps & Container Fundamentals",
    issuer: "Certification Authority",
    category: "DevOps & Cloud",
    date: "Completed",
    skills: ["Docker", "CI/CD Pipelines", "Git Workflows", "Telemetry"],
    color: "from-indigo-500 to-purple-600",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>06. VERIFIED CREDENTIALS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Certifications & Accreditations
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Validated domain proficiencies in software development, Linux administration, and DevOps.
        </p>
      </motion.div>

      {/* Certifications Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            className="glass-panel p-6 rounded-2xl border border-slate-800/80 glass-panel-hover flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-white shadow-md`}
                >
                  <Award className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-400">
                  {cert.category}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">
                {cert.title}
              </h3>

              <p className="text-xs text-cyan-400 font-medium mb-4">
                {cert.issuer}
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-4 mt-2">
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                  >
                    {skill}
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

export default Certifications;
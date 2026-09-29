import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, BookOpen, CheckCircle } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>05. ACADEMIC FOUNDATION</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Education & Coursework
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Rigorous engineering background with strong algorithmic foundations.
        </p>
      </motion.div>

      {/* Main Education Glass Card */}
      <motion.div
        className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800/80 glass-panel-hover"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shrink-0">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-[11px] font-mono text-cyan-300">
                  Undergraduate Degree
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                  CGPA: 7.87 / 10
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Bachelor of Engineering (B.E.)
              </h3>
              <p className="text-base text-cyan-400 font-semibold mt-0.5">
                Computer Science and Engineering
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:items-end text-xs font-mono text-slate-400 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>2022 – 2026 (Graduation Year)</span>
            </div>
            <div className="text-slate-300 font-semibold">
              Rashtrasant Tukadoji Maharaj Nagpur University
            </div>
          </div>
        </div>

        {/* Academic Highlights & Key Modules */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div>
            <h4 className="text-sm font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Core Engineering Coursework</span>
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                "Operating Systems",
                "Computer Networks",
                "Database Systems (DBMS)",
                "Data Structures & Algorithms",
                "Cloud Computing",
                "Software Engineering",
                "Object-Oriented Programming",
                "Linux Kernel Internals",
              ].map((course) => (
                <div
                  key={course}
                  className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{course}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-4 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Academic Highlights</span>
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                Consistently maintained high academic standing (7.87 CGPA) with hands-on lab projects spanning distributed databases, operating systems, and web frameworks.
              </p>
              <p className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                Active participant in technical symposiums, coding challenges, and open-source system design workshops.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
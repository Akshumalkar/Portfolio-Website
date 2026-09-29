import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const GithubStats = () => {
  const githubUsername = "Akshumalkar";

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4">
          <span>07. OPEN SOURCE & ACTIVITY</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          GitHub & Code Activity
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Continuous development, commits, and open-source contributions.
        </p>
      </motion.div>

      {/* GitHub Calendar Container */}
      <motion.div
        className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800/80 mb-10 overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
              <FaGithub className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Contribution Heatmap
              </h3>
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>@{githubUsername}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 transition border border-slate-700"
          >
            <span>Follow on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto flex justify-center py-2">
          <GitHubCalendar
            username={githubUsername}
            colorScheme="dark"
            fontSize={12}
            blockSize={13}
            blockMargin={4}
          />
        </div>
      </motion.div>

      {/* GitHub Analytics Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          className="glass-panel rounded-2xl p-4 border border-slate-800/80 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=tokyonight&bg_color=0f172a&border_color=1e293b&title_color=38bdf8&text_color=94a3b8&icon_color=06b6d4&hide_border=true`}
            alt="GitHub Stats"
            className="w-full h-auto rounded-xl"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          className="glass-panel rounded-2xl p-4 border border-slate-800/80 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=tokyonight&background=0f172a&border=1e293b&stroke=38bdf8&ring=06b6d4&fire=38bdf8&currStreakNum=f1f5f9&sideNums=94a3b8&hide_border=true`}
            alt="GitHub Streak"
            className="w-full h-auto rounded-xl"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          className="glass-panel rounded-2xl p-4 border border-slate-800/80 flex items-center justify-center overflow-hidden md:col-span-2 lg:col-span-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=tokyonight&bg_color=0f172a&border_color=1e293b&title_color=38bdf8&text_color=94a3b8&hide_border=true`}
            alt="Top Languages"
            className="w-full h-auto rounded-xl"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default GithubStats;
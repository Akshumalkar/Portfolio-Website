import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
const GithubStats = () => {
  const githubUsername = "Akshumalkar";

  return (
    <section
      id="github"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-16">
        GitHub Statistics
      </h2>

      {/* Contribution Calendar */}
      <motion.div
        className="glass rounded-3xl p-8 overflow-x-auto"
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        viewport={{ once: true }}
      >
        <div className="overflow-x-auto">
          <GitHubCalendar
            username={githubUsername}
            colorScheme="dark"
          />
        </div>  
      </motion.div>

      {/* Stats Cards */}
      <div className="grid lg:grid-cols-3 gap-8 mt-12">

        <motion.div
          className="glass rounded-3xl p-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=tokyonight`}
            alt="GitHub Stats"
            className="w-full"
          />
        </motion.div>

        <motion.div
          className="glass rounded-3xl p-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <img
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=tokyonight`}
            alt="GitHub Streak"
            className="w-full"
          />
        </motion.div>

        <motion.div
          className="glass rounded-3xl p-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <img
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=tokyonight`}
            alt="Top Languages"
            className="w-full"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default GithubStats;
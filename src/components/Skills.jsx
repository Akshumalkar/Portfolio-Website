import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiGrafana,
  SiPrometheus,
  SiTailwindcss,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <FaReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "REST APIs" },
    ],
  },

  {
    title: "Database",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },

  {
    title: "DevOps & Cloud",
    skills: [
      { name: "Docker", icon: <FaDocker /> },
      { name: "Linux", icon: <FaLinux /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Prometheus", icon: <SiPrometheus /> },
      { name: "Grafana", icon: <SiGrafana /> },
      { name: "CI/CD" },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-16">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            className="glass p-8 rounded-3xl"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-blue-400 mb-6">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-4">

              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="
                  flex items-center gap-2
                  px-4 py-3
                  rounded-xl
                  bg-slate-800
                  hover:bg-blue-500
                  transition
                  duration-300
                  cursor-pointer
                "
                >
                  {skill.icon}

                  <span>{skill.name}</span>
                </div>
              ))}

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Skills;
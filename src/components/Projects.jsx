import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Linux Fleet Management Platform",
    category: "Full Stack",
    description:
      "Centralized Linux infrastructure management platform with monitoring, automation, and real-time server visibility.",

    technologies: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Prometheus",
      "Grafana",
    ],

    github: "#",
    demo: "#",
  },

  {
    id: 2,
    title: "Infrastructure Monitoring Dashboard",
    category: "DevOps",
    description:
      "Real-time infrastructure monitoring dashboard with metrics visualization, alerting, and performance tracking.",

    technologies: [
      "FastAPI",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
    ],

    github: "#",
    demo: "#",
  },

  {
    id: 3,
    title: "AI Code Review Assistant",
    category: "AI",
    description:
      "AI-powered code analysis tool that detects bugs and suggests code optimizations using NLP models.",

    technologies: [
      "Python",
      "Groq API",
      "NLP",
      "Machine Learning",
    ],

    github: "#",
    demo: "#",
  },
];

const filters = [
  "All",
  "Full Stack",
  "DevOps",
  "AI",
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-6">
        Featured Projects
      </h2>

      <p className="text-center text-gray-400 mb-10">
        Showing {filteredProjects.length} project(s)
      </p>

      {/* Filter Buttons */}
      <div className="flex justify-center flex-wrap gap-4 mb-12">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              px-5 py-2 rounded-xl
              transition-all duration-300
              ${
                activeFilter === filter
                  ? "bg-blue-500 text-white"
                  : "bg-slate-800 hover:bg-slate-700"
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout
            whileHover={{
              y: -8,
            }}
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.5,
            }}
            viewport={{ once: true }}
            className="glass rounded-3xl overflow-hidden"
          >
            {/* Project Banner */}
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>

            <div className="p-6">
              <p className="text-blue-400 text-sm font-medium">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {project.title}
              </h3>

              <p className="text-gray-300 mt-4 leading-7">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3 py-1
                      rounded-full
                      bg-slate-800
                      text-sm
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center gap-2
                    px-4 py-2
                    rounded-xl
                    bg-slate-800
                    hover:bg-blue-500
                    transition
                  "
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center gap-2
                    px-4 py-2
                    rounded-xl
                    bg-blue-500
                    hover:bg-blue-600
                    transition
                  "
                >
                  <FaExternalLinkAlt />
                  Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
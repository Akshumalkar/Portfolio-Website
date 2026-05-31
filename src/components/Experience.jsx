import { motion } from "framer-motion";

const experiences = [
  {
    role: "Web Developer & Network Testing Intern",
    company: "IT-NetworkZ Solution Pvt. Ltd.",
    duration: "Feb 2026 – Apr 2026",
    points: [
      "Developed responsive web applications using modern web technologies.",
      "Performed network testing, troubleshooting, and validation.",
      "Collaborated with development teams during deployment activities.",
      "Improved application usability and testing efficiency.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-20">
        Experience
      </h2>

      <div className="relative">

        {/* Timeline Line */}
        <div className="absolute left-5 top-0 w-1 h-full bg-blue-500"></div>

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative pl-16 mb-16"
          >
            {/* Timeline Dot */}
            <div className="absolute left-0 top-3 w-10 h-10 rounded-full bg-blue-500 border-4 border-slate-950"></div>

            <div className="glass rounded-3xl p-8">

              <h3 className="text-2xl font-bold">
                {exp.role}
              </h3>

              <p className="text-blue-400 mt-2">
                {exp.company}
              </p>

              <p className="text-gray-400 mt-1">
                {exp.duration}
              </p>

              <ul className="mt-6 space-y-3">
                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    className="text-gray-300 flex gap-3"
                  >
                    <span className="text-blue-400">▹</span>
                    {point}
                  </li>
                ))}
              </ul>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
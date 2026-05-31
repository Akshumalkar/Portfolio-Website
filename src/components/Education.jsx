import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-16">
        Education
      </h2>

      <motion.div
        className="glass rounded-3xl p-8 md:p-12"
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
        <div className="flex items-center gap-4 mb-6">
          <FaGraduationCap className="text-4xl text-blue-400" />

          <div>
            <h3 className="text-2xl font-bold">
              Bachelor of Engineering
            </h3>

            <p className="text-blue-400">
              Computer Science & Engineering
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div>
            <h4 className="text-gray-400">
              University
            </h4>

            <p className="font-medium">
              Rashtrasant Tukadoji Maharaj Nagpur, University
            </p>
          </div>

          <div>
            <h4 className="text-gray-400">
              CGPA
            </h4>

            <p className="font-medium">
              7.87 / 10
            </p>
          </div>

          <div>
            <h4 className="text-gray-400">
              Graduation Year
            </h4>

            <p className="font-medium">
              2026
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Education;
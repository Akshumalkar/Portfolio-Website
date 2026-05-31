import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

const certifications = [
  {
    title: "Python Programming",
    issuer: "Certification Provider",
  },
  {
    title: "Full Stack Development",
    issuer: "Technohackes Pvt. Ltd.",
  },
  {
    title: "DevOps Fundamentals",
    issuer: "Certification Provider",
  },
  {
    title: "Linux Administration",
    issuer: "Certification Provider",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-16">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            className="glass rounded-3xl p-6"
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
          >
            <FaCertificate className="text-4xl text-blue-400 mb-4" />

            <h3 className="text-xl font-semibold mb-2">
              {cert.title}
            </h3>

            <p className="text-gray-400">
              {cert.issuer}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Certifications;
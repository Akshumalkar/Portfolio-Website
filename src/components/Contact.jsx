import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-center mb-16">
        Contact Me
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
        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div>
            <h3 className="text-2xl font-bold mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              I'm always interested in discussing
              software development, full-stack engineering,
              DevOps, cloud technologies, and exciting
              opportunities.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-blue-400" />
                <span>your-akshaymalkar01@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-blue-400" />
                <span>+91 7083704774</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-blue-400" />
                <span>Jalgaon, Maharashtra, India</span>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div>
            <h3 className="text-2xl font-bold mb-6">
              Social Profiles
            </h3>

            <div className="flex gap-6 text-4xl">

              <a
                href="https://github.com/Akshumalkar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/akshay-malkar-9342172a2"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                <FaLinkedin />
              </a>

            </div>

            <div className="mt-10">
              <a
                href="/resume.pdf"
                download
                className="
                  inline-block
                  bg-blue-500
                  hover:bg-blue-600
                  transition
                  px-6 py-3
                  rounded-xl
                "
              >
                Download Resume
              </a>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
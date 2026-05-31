import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="text-blue-400 mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Akshay Malkar
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold text-purple-400">
            <Typewriter
              words={[
                "Full Stack Developer",
                "DevOps Enthusiast",
                "Cloud Engineer",
                "Linux Administrator"
              ]}
              loop
              cursor
              cursorStyle="|"
            />
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl">
            I build scalable web applications,
            cloud-native solutions, and automation tools.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">

            <button className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl font-medium">
              View Projects
            </button>

            <a
              href="/resume.pdf"
              download
              className="border border-blue-500 px-6 py-3 rounded-xl hover:bg-blue-500 transition"
            >
              Download Resume
            </a>

          </div>

        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <motion.img
            src="/profile.png"
            alt="Akshay"
            className="w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-blue-500 shadow-2xl"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
          />

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;
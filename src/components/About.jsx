import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-12 text-center">
          About Me
        </h2>

        <div className="glass rounded-3xl p-8 md:p-12">

          <p className="text-gray-300 leading-8 text-lg">
            I am a passionate Full Stack Developer with
            expertise in building scalable web applications,
            backend systems, and DevOps solutions.

            My interests include cloud computing,
            Linux system administration, infrastructure
            monitoring, automation, and modern web
            technologies.

            I enjoy solving real-world problems through
            software engineering and continuously improving
            my technical skills.
          </p>

          <div className="mt-8">
            <h3 className="text-2xl font-semibold text-blue-400 mb-4">
              Career Objective
            </h3>

            <p className="text-gray-300 leading-8">
              To work in a challenging environment where I
              can contribute my software development and
              DevOps skills while learning modern
              technologies and building impactful solutions.
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default About;
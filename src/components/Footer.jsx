import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left Side */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-blue-400">
              Akshay Malkar
            </h3>

            <p className="text-gray-400 mt-2">
              Full Stack Developer | DevOps Enthusiast
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 text-2xl">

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

        </div>

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Akshay Malkar.
            All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="
              bg-blue-500
              hover:bg-blue-600
              transition
              p-3
              rounded-full
            "
          >
            <FaArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
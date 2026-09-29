import { ArrowUp, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-scroll";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#04060d] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand & Narrative */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-cyan-500/20">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-lg text-white">
                Akshay Malkar<span className="text-cyan-400">.dev</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Full Stack Developer & DevOps Engineer specializing in scalable web systems and resilient Linux infrastructure.
            </p>
          </div>

          {/* Quick Nav Anchor Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-slate-400">
            {["about", "skills", "experience", "projects", "education", "contact"].map(
              (sec) => (
                <Link
                  key={sec}
                  to={sec}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className="hover:text-cyan-400 capitalize cursor-pointer transition"
                >
                  {sec}
                </Link>
              )
            )}
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Akshumalkar"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-cyan-500/40 transition"
              aria-label="GitHub"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/akshay-malkar-9342172a2"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold transition shadow-lg shadow-cyan-500/20 hover:scale-105 cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} Akshay Malkar. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Engineered with React 19, Tailwind CSS & Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
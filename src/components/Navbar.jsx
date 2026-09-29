import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Terminal, FileDown, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Experience", to: "experience" },
    { name: "Projects", to: "projects" },
    { name: "Education", to: "education" },
    { name: "Certifications", to: "certifications" },
    { name: "Activity", to: "github" },
    { name: "Contact", to: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050811]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Live Status */}
        <div className="flex items-center gap-4">
          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="group flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                Akshay<span className="text-cyan-400">.dev</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">
                Systems & Full Stack
              </span>
            </div>
          </Link>

          {/* Availability Beacon */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for Hire</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 border border-slate-800/90 rounded-full px-4 py-1.5 backdrop-blur-md">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="text-cyan-400 bg-slate-800/80 font-semibold shadow-sm"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 cursor-pointer transition-all duration-200"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Action Buttons & Socials */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="https://github.com/Akshumalkar"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition border border-transparent hover:border-slate-700"
            aria-label="GitHub Profile"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/akshay-malkar-9342172a2"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/70 transition border border-transparent hover:border-slate-700"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>

          <Link
            to="contact"
            smooth={true}
            offset={-80}
            duration={500}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all duration-200 shadow-md shadow-cyan-500/20 cursor-pointer font-medium"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Contact</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-cyan-400 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0a0f1d]/95 backdrop-blur-2xl border-b border-slate-800 px-6 py-6 shadow-2xl transition-all">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                activeClass="text-cyan-400 font-semibold bg-slate-800/60"
                className="px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white cursor-pointer transition-all"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <div className="pt-4 mt-2 border-t border-slate-800 flex items-center justify-between">
              <div className="flex gap-3">
                <a
                  href="https://github.com/Akshumalkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/akshay-malkar-9342172a2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
              </div>

              <Link
                to="contact"
                smooth={true}
                offset={-80}
                duration={500}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500"
                onClick={() => setMenuOpen(false)}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
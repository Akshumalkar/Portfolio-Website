import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, setDarkMode } = useTheme();
  const navItems = [
    "about",
    "skills",
    "experience",
    "projects",
    "education",
    "certifications",
    "github",
    "contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/10 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold text-blue-400">
          Akshay.dev
        </h1>
        <div className="flex items-center gap-4">

  <button
    onClick={() => setDarkMode(!darkMode)}
    className="
      p-2
      rounded-lg
      bg-slate-800
      hover:bg-slate-700
      transition
    "
  >
    {darkMode ? <FaSun /> : <FaMoon />}
  </button>

</div>
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={500}
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item}
            </Link>
          ))}
        </div>
          
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-white/10">

          {navItems.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={500}
              className="block p-4 cursor-pointer hover:bg-slate-800"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}

        </div>
      )}
    </nav>
  );
};

export default Navbar;
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Education", path: "/education" },
    { name: "Experience", path: "/experience" },
    { name: "Contact Us", path: "/contact" },
  ];

  // Update clock every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="bg-[#0b0120] shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:text-white transition duration-300"
        >
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            MyPortfolio
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative font-medium transition duration-300 ${
                  isActive
                    ? "text-white shadow-[0_0_20px_rgba(236,72,153,0.9)]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-0 bottom-0 w-full h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.9)]"></span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Clock */}
        <div className="hidden md:block text-white font-semibold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 px-4 py-1 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.8)] border border-white/20">
          🕒 {time}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center space-x-4">
          <span className="text-white font-semibold text-sm">{time}</span>
          <button onClick={toggleMenu}>
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0b0120] px-4 pb-4 space-y-3 text-center rounded-b-xl shadow-lg border-t border-white/10">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`block py-2 rounded-md font-medium relative transition duration-300 ${
                  isActive
                    ? "text-white shadow-[0_0_20px_rgba(236,72,153,0.9)]"
                    : "text-white/80 hover:text-white"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-0 bottom-0 w-full h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.9)]"></span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}

import { useState } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ];

  const menuVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: "-100%" },
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-secondary-light/80 dark:bg-secondary-dark/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Name */}
          <a href="#" className="text-2xl font-bold text-accent">
            Arpit Tiwari
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-text-light dark:text-text-dark hover:text-accent dark:hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button onClick={toggleTheme} className="text-xl">
              {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleTheme} className="text-xl mr-4">
              {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        animate={isOpen ? "open" : "closed"}
        variants={menuVariants}
        transition={{ type: 'tween' }}
        className={`md:hidden absolute top-16 left-0 w-full bg-secondary-light dark:bg-secondary-dark shadow-md flex flex-col items-center space-y-4 py-4 ${
          isOpen ? 'block' : 'hidden'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-text-light dark:text-text-dark hover:text-accent dark:hover:text-accent transition-colors"
            onClick={() => setIsOpen(false)} // Close menu on click
          >
            {link.label}
          </a>
        ))}
      </motion.div>
    </nav>
  );
};

export default Navbar;
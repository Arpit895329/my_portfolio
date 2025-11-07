import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-secondary-light dark:bg-secondary-dark border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-text-light/70 dark:text-text-dark/70 mb-4 md:mb-0">
          © {new Date().getFullYear()} Arpit Tiwari. All rights reserved.
        </p>
        <div className="flex gap-6 text-2xl">
          <a href="https://www.linkedin.com/in/arpitfav2708/" aria-label="LinkedIn" className="hover:text-accent transition-colors"><FiLinkedin /></a>
          <a href="https://github.com/Arpit895329" aria-label="GitHub" className="hover:text-accent transition-colors"><FiGithub /></a>
          <a href="mailto:arpit2916@gmail.com" aria-label="Email" className="hover:text-accent transition-colors"><FiMail /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
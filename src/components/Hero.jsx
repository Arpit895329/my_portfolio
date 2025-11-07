import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-4rem)] flex items-center bg-primary-light dark:bg-primary-dark"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left Content */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Hi, I'm <span className="text-accent">Arpit Tiwari</span>
          </h1>
          <p className="text-2xl md:text-3xl font-semibold mb-6">
            Java Developer
          </p>
          <p className="text-lg text-text-light/80 dark:text-text-dark/80 mb-8">
            Building seamless web experiences from front to back.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="bg-accent text-white px-6 py-3 rounded-md font-semibold hover:bg-accent-hover transition-all duration-300"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="bg-secondary-light dark:bg-secondary-dark border border-gray-300 dark:border-gray-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Content (Image Placeholder) */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Placeholder for your photo. 
            Replace the div with: <img src="/path-to-your-photo.jpg" alt="[Your Name]" /> 
          */
          }

          <img 
            src="/myphoto.jpg" 
            alt="Arpit Tiwari" 
            className="w-64 h-64 md:w-96 md:h-96 rounded-full object-cover"
          />

        
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

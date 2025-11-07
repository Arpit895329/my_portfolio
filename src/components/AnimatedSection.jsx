import { motion } from 'framer-motion';

// This is a reusable component to wrap sections for scroll-based animations
const AnimatedSection = ({ children, id }) => {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
  };

  return (
    <motion.section
      id={id}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} // Trigger when 20% is in view
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </motion.section>
  );
};

export default AnimatedSection;
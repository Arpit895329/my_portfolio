import AnimatedSection from './AnimatedSection';
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: <FiLinkedin />,
    url: '#', // Replace with your LinkedIn URL
  },
  {
    name: 'GitHub',
    icon: <FiGithub />,
    url: '#', // Replace with your GitHub URL
  },
  {
    name: 'Email',
    icon: <FiMail />,
    url: 'mailto:your.email@example.com', // Replace with your email
  },
];

const Contact = () => {
  return (
    <AnimatedSection id="contact">
      <h2>Get In Touch</h2>
      <div className="flex flex-col md:flex-row gap-12">
        {/* Left Side: Info & Links */}
        <div className="md:w-1/3">
          <p className="text-lg text-text-light/90 dark:text-text-dark/90 mb-6">
            I'm currently open to new opportunities. Whether you have a question or 
            just want to say hi, feel free to reach out.
          </p>
          <div className="space-y-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg hover:text-accent transition-colors"
              >
                <span className="text-2xl">{link.icon}</span>
                <span>{link.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="md:w-2/3">
          {/* For a functional form, use a service like Netlify Forms, Formspree, or a custom backend.
            For Netlify, add: data-netlify="true" to the <form> tag.
            For Formspree, set the action attribute to your Formspree endpoint.
          */}
          <form 
            action="https://formspree.io/f/xnnoepde" // Replace with your Formspree ID
            method="POST"
            className="bg-secondary-light dark:bg-secondary-dark p-8 rounded-lg shadow-lg space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="w-full px-4 py-2 rounded-md bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="w-full px-4 py-2 rounded-md bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <textarea
                name="message"
                id="message"
                rows="5"
                required
                className="w-full px-4 py-2 rounded-md bg-primary-light dark:bg-primary-dark border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-accent"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-accent text-white px-6 py-3 rounded-md font-semibold hover:bg-accent-hover transition-all duration-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;
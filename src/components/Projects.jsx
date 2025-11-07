import AnimatedSection from './AnimatedSection';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

// Placeholder data - replace with your projects
const projectData = [
  {
    title: 'Java File Transfer System',
    description: 'A robust backend service built with Java & Spring Boot to manage secure and efficient file uploads, downloads, and storage via a REST API.',
    tech: ['Java', 'Spring Boot', 'REST API', 'MySQL'], 
    image: '/Gemini_Generated_Image_6utd7v6utd7v6utd.png', // Make sure this image is in your public/ folder
    github: 'https://github.com/Arpit895329/web-file-transfer',
    live: 'https://web-file-transfer.onrender.com', 
  },
  
  // {
  //   title: 'Project Two Title',
  //   description: 'A brief description of the project, what it does, and the problem it solves.',
  //   tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
  //   image: 'https://via.placeholder.com/400x250/1F2937/E5E7EB?text=Project+Thumbnail',
  //   github: '#',
  //   live: '#',
  // },
  // ...other commented projects...
];

const ProjectCard = ({ project }) => (
  <div className="bg-secondary-light dark:bg-secondary-dark rounded-lg shadow-lg overflow-hidden flex flex-col transition-all duration-300 transform hover:shadow-xl hover:-translate-y-1">
    <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-text-light/80 dark:text-text-dark/80 mb-4 flex-grow">
        {project.description}
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="bg-accent/10 text-accent dark:bg-accent/20 dark:text-indigo-300 text-xs font-semibold px-2.5 py-0.5 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-4 text-2xl">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
          aria-label="GitHub Repository"
        >
          <FiGithub />
        </a>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
          aria-label="Live Demo"
        >
          <FiExternalLink />
        </a>
      </div>
    </div>
  </div>
);

const Projects = () => {
  return (
    <AnimatedSection id="projects">
      <h2>My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* This will map out your first project */}
        {projectData.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}

        {/* --- THIS IS THE NEW "COMING SOON" CARD --- */}
        <div 
          className="bg-secondary-light dark:bg-secondary-dark rounded-lg shadow-lg p-6 
                     flex flex-col items-center justify-center text-center 
                     border-2 border-dashed border-gray-300 dark:border-gray-600"
        >
          <div className="text-5xl mb-4">
            🏗️
          </div>
          <h3 className="text-xl font-semibold mb-2">More in the Works</h3>
          <p className="text-text-light/70 dark:text-text-dark/70">
            I'm actively building new projects. Check back soon for more!
          </p>
        </div>
        
      </div>
    </AnimatedSection>
  );
};

export default Projects;
import AnimatedSection from './AnimatedSection';
import { 
  FaReact, FaNodeJs, FaJava, FaHtml5, FaCss3Alt, FaJsSquare, FaDatabase, FaGithub
} from 'react-icons/fa';
import { SiSpringboot, SiMongodb, SiMysql, SiExpress, SiTailwindcss,SiC,SiPython } from 'react-icons/si';

const skills = [
  { name: 'Java', icon: <FaJava className="text-red-500" /> },
  { name: 'Spring Boot', icon: <SiSpringboot className="text-green-600" /> },
  { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
  { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400" /> },
  { name: 'Python', icon: <SiPython className="text-yellow-400" /> },
  { name: 'C Language', icon: <SiC className="text-blue-500" /> },
  // { name: 'React', icon: <FaReact className="text-cyan-400" /> },
  // { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" /> },
  // { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
  // { name: 'Express', icon: <SiExpress className="text-gray-400" /> },
  // { name: 'MongoDB', icon: <SiMongodb className="text-green-700" /> },
  { name: 'MySQL', icon: <SiMysql className="text-blue-600" /> },
  { name: 'Databases', icon: <FaDatabase className="text-indigo-400" /> },
   { name: 'GitHub', icon: <FaGithub className="text-gray-400" /> },
  //  { name: 'JDBC', icon: (
  //     <div className="flex items-center space-x-1">
  //       <FaJava className="text-orange-500" />
  //       <FaDatabase className="text-indigo-400" />
  //     </div>
  //   ) 
  // }
];

const Skills = () => {
  return (
    <AnimatedSection id="skills">
      <h2>My Tech Stack</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center p-6 bg-secondary-light dark:bg-secondary-dark rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <div className="text-5xl mb-3">{skill.icon}</div>
            <p className="font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Skills;
import AnimatedSection from "./AnimatedSection";

// Placeholder data
const workData = [
  {
    role: "GenAI Powered Data Analytics Intern",
    company: "Tata Group (Forage Virtual Experience)",
    date: "Aug 2025",
    description:
      "Completed a virtual job simulation focused on data analytics using AI. Gained hands-on experience in exploratory data analysis, risk profiling, delinquency prediction with AI, data storytelling, and implementing AI-driven collection strategies.",
  },
];

const educationData = [
  {
    degree: "Master of Computer Applications(MCA)",
    school: "United Institute of Management - Allahabad",
    date: "2024 - 2026",
    description:
      "Pursuing postgraduate studies in Computer Applications with a focus on software development, data structures, database management, networking, and emerging technologies such as AI and cloud computing.",
  },
];

const ExperienceCard = ({ item }) => (
  <div className="bg-secondary-light dark:bg-secondary-dark p-6 rounded-lg shadow-md mb-6 transition-all duration-300 hover:shadow-lg">
    <div className="flex justify-between items-start mb-2">
      <div>
        <h3 className="text-xl font-bold text-accent">
          {item.role || item.degree}
        </h3>
        <p className="font-semibold">{item.company || item.school}</p>
      </div>
      <span className="text-sm text-text-light/70 dark:text-text-dark/70 whitespace-nowrap pt-1">
        {item.date}
      </span>
    </div>
    <p className="text-text-light/90 dark:text-text-dark/90">
      {item.description}
    </p>
  </div>
);

const Experience = () => {
  return (
    <AnimatedSection id="experience">
      <h2 className="mb-16">Experience & Education</h2>
      <div className="grid md:grid-cols-2 gap-16">
        {/* Experience Column */}
        <div>
          <h3 className="text-2xl font-bold mb-8 border-b-2 border-accent pb-2">
            Work Experience
          </h3>
          <div className="relative">
            {/* You can add a timeline line here if desired */}
            {workData.map((job) => (
              <ExperienceCard key={job.company} item={job} />
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <h3 className="text-2xl font-bold mb-8 border-b-2 border-accent pb-2">
            Education
          </h3>
          <div className="relative">
            {educationData.map((edu) => (
              <ExperienceCard key={edu.school} item={edu} />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Experience;

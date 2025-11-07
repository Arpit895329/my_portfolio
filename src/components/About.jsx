import AnimatedSection from "./AnimatedSection";

const About = () => {
  return (
    <AnimatedSection id="about">
      <h2>About Me</h2>
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img  src="src\assets\Gemini_Generated_Image_soswzbsoswzbsosw.png" alt="about me" className="h-[370px] w-[500px] object-cover" />
        </div>
        <div className="md:w-1/2 text-lg text-text-light/90 dark:text-text-dark/90 space-y-4">
          <p>
            Hello there! I am an enthusiastic <strong>Full Stack Developer</strong> with a
            primary focus is on creating lightweight and scalable backend
            services. I enjoy building stable server-side solutions which run
            web applications smoothly and modernly.
          </p>
          <p>
            My core skills are with backend tooling: <strong>Java</strong>, <strong>Spring Boot</strong>,
            <strong> Hibernate</strong>, and <strong>JDBC</strong>. Here my skills are leveraged to create secure,
            easily-maintained, and high-performing APIs. With <strong>MySQL</strong>, I support
            the database layer with logical schema design and effective data
            management.
          </p>
          <p>
            On the frontend, I use <strong>HTML</strong>, <strong>CSS</strong>,
            and <strong>JavaScript</strong> to build responsive interfaces. I
            work with tools like <strong>Git</strong>, <strong>GitHub</strong>,
            and <strong>VS Code</strong> for efficient and organized
            development.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;

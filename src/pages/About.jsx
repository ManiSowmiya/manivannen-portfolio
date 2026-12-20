import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Database,
  Layers,
  Rocket,
  Users,
} from "lucide-react";

const highlights = [
  {
    icon: <Smartphone size={25} />,
    title: "Mobile Development",
    description:
      "Building cross-platform mobile applications using React Native and Expo.",
  },
  {
    icon: <Code2 size={25} />,
    title: "Web Development",
    description:
      "Developing responsive web applications using React and modern JavaScript.",
  },
  {
    icon: <Database size={25} />,
    title: "Backend Development",
    description:
      "Creating REST APIs and managing databases using Node.js, Express and MongoDB.",
  },
  {
    icon: <Layers size={25} />,
    title: "Clean Architecture",
    description:
      "Building reusable components, maintainable code and scalable application structures.",
  },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">GET TO KNOW ME</span>
          <h2>
            About <span className="gradient-text">Me</span>
          </h2>
          <p>A little more about my journey and what I do.</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>
              Passionate Developer Creating
              <span className="gradient-text"> Digital Experiences</span>
            </h3>

            <p>
              I'm a software developer specializing in React Native and modern
              JavaScript technologies. I enjoy building scalable mobile and web
              applications that solve real-world problems.
            </p>

            <p>
              My experience includes developing banking applications, social
              media platforms, HR management systems and POS applications. I
              have worked on application architecture, REST API integration,
              authentication, database management and performance optimization.
            </p>

            <p>
              I'm also expanding my expertise in the MERN stack, focusing on
              full-stack development with React, Node.js, Express and MongoDB.
            </p>

            <div className="about-details">
              <div>
                <Rocket size={20} />
                <span>Performance-focused development</span>
              </div>

              <div>
                <Users size={20} />
                <span>Team collaboration and problem-solving</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {highlights.map((item, index) => (
              <motion.div
                className="highlight-card"
                key={item.title}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="highlight-icon">{item.icon}</div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="stat-card">
            <h3>04+</h3>
            <p>Featured Projects</p>
          </div>

          <div className="stat-card">
            <h3>02</h3>
            <p>Development Platforms</p>
          </div>

          <div className="stat-card">
            <h3>04+</h3>
            <p>Core Technology Areas</p>
          </div>

          <div className="stat-card">
            <h3>100%</h3>
            <p>Passion for Learning</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

import { motion } from "framer-motion";
import { Smartphone, Globe, Server, Database, Code2 } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Globe size={24} />,
    skills: [
      { name: "React.js", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "HTML & CSS", level: 85 },
      { name: "React Router", level: 80 },
    ],
  },
  {
    title: "Mobile Development",
    icon: <Smartphone size={24} />,
    skills: [
      { name: "React Native", level: 90 },
      { name: "Expo", level: 85 },
      { name: "Android Java", level: 75 },
      { name: "React Navigation", level: 85 },
    ],
  },
  {
    title: "Backend Development",
    icon: <Server size={24} />,
    skills: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 75 },
      { name: "REST APIs", level: 85 },
      { name: "JWT Authentication", level: 80 },
    ],
  },
  {
    title: "Database & Tools",
    icon: <Database size={24} />,
    skills: [
      { name: "MongoDB", level: 70 },
      { name: "SQLite", level: 85 },
      { name: "Git & GitHub", level: 80 },
      { name: "Firebase", level: 75 },
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">MY EXPERTISE</span>

          <h2>
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <p>Technologies and tools I use to build applications.</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              className="skill-card"
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="skill-card-heading">
                <div className="skill-category-icon">{category.icon}</div>

                <h3>{category.title}</h3>
              </div>

              {category.skills.map((skill, skillIndex) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="skill-progress">
                    <motion.div
                      className="skill-progress-bar"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: skillIndex * 0.1,
                      }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        <div className="additional-skills">
          <Code2 size={22} />
          <div>
            <h3>Additional Technologies</h3>
            <p>
              Zustand · Redux Toolkit · SQLite · Firebase · Microsoft Azure SSO
              · ServiceNow · REST API Integration
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Smartphone,
  Code2,
  Database,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    role: "React Native Developer",
    company: "Right Prompt Technologies Pvt. Ltd.",
    duration: "Current",
    type: "Professional Experience",
    description:
      "Developing scalable mobile applications using React Native and modern JavaScript technologies.",
    responsibilities: [
      "Developing cross-platform mobile applications using React Native and Expo.",
      "Implementing reusable components and scalable application architecture.",
      "Integrating REST APIs, authentication and third-party services.",
      "Implementing offline-first functionality using SQLite and background synchronization.",
      "Optimizing application performance and improving user experience.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "SQLite",
      "REST APIs",
      "ServiceNow",
      "Azure SSO",
    ],
  },
  {
    role: "React Native Technical Lead",
    company: "Investing Wisely – HR Management",
    duration: "Jan 2024 – Jan 2025",
    type: "Project Experience",
    description:
      "Led mobile application development for an HR management solution.",
    responsibilities: [
      "Developed and maintained HR management mobile application features.",
      "Designed reusable components and application workflows.",
      "Integrated backend APIs and managed application state.",
      "Coordinated development activities and maintained code quality.",
    ],
    technologies: ["React Native", "JavaScript", "REST APIs", "Redux"],
  },
  {
    role: "Android Developer",
    company: "Clonet CLO-Touch – POS Applications",
    duration: "2020 – 2022",
    type: "Project Experience",
    description:
      "Developed Android-based POS and dashboard applications using Java.",
    responsibilities: [
      "Developed POS applications with payment and transaction management features.",
      "Integrated REST APIs using Retrofit and OkHttp.",
      "Implemented offline data storage using Room Database.",
      "Developed dashboards with sales analytics and reporting features.",
    ],
    technologies: ["Java", "Android", "Retrofit", "Room Database", "Firebase"],
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">MY PROFESSIONAL JOURNEY</span>

          <h2>
            Work <span className="gradient-text">Experience</span>
          </h2>

          <p>My professional journey, projects and technical contributions.</p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <motion.div
              className="timeline-item"
              key={experience.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Timeline Indicator */}
              <div className="timeline-indicator">
                <div className="timeline-icon">
                  <BriefcaseBusiness size={20} />
                </div>
              </div>

              {/* Experience Card */}
              <div className="experience-card">
                <div className="experience-header">
                  <div>
                    <span className="experience-type">{experience.type}</span>

                    <h3>{experience.role}</h3>

                    <h4>{experience.company}</h4>
                  </div>

                  <span className="experience-duration">
                    {experience.duration}
                  </span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="responsibilities">
                  <h5>
                    <CheckCircle2 size={17} />
                    Key Responsibilities
                  </h5>

                  <ul>
                    {experience.responsibilities.map(
                      (responsibility, index) => (
                        <li key={index}>{responsibility}</li>
                      ),
                    )}
                  </ul>
                </div>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Link } from "react-router-dom";

function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="project-image-container">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="project-image"
          loading="lazy"
        />

        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-content">
        <div className="project-heading">
          <h3>{project.title}</h3>

          <Code2 size={21} />
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-technologies">
          {project.technologies.slice(0, 4).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <Link to={`/projects/${project.id}`} className="project-details-btn">
          View Project Details
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </motion.div>
  );
}

export default ProjectCard;

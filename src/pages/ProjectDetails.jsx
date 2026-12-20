import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Code2 } from "lucide-react";

import { projects } from "../data/projects";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="project-details-section">
        <div className="container">
          <h2>Project Not Found</h2>
          <Link to="/projects">Back to Projects</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="project-details-section">
      <div className="container">
        <Link to="/projects" className="back-projects">
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        <motion.div
          className="project-details-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="section-subtitle">{project.type}</span>

          <h1>{project.title}</h1>

          <p>{project.description}</p>
        </motion.div>

        <div className="project-details-image">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="project-details-grid">
          <div className="project-overview">
            <h2>Project Overview</h2>

            <p>{project.details}</p>

            <h2>Key Features</h2>

            <div className="project-features">
              {project.features.map((feature) => (
                <div key={feature}>
                  <CheckCircle2 size={19} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="project-info-card">
            <h3>Project Information</h3>

            <div>
              <span>Project Category</span>
              <strong>{project.category}</strong>
            </div>

            <div>
              <span>My Role</span>
              <strong>{project.role}</strong>
            </div>

            <div>
              <span>Project Type</span>
              <strong>{project.type}</strong>
            </div>

            <h3>
              <Code2 size={20} />
              Technologies
            </h3>

            <div className="project-details-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>
        {/* View in both portrait & landscap oriented screenshots */}
        {/* <div className="project-gallery">
          <h2>
            Project <span className="gradient-text">Gallery</span>
          </h2>

          <div className="project-gallery-grid">
            {project.gallery.map((image, index) => (
              <motion.div
                key={image}
                className="gallery-image"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <img
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div> */}
        {/* View only portrait-oriented screenshots */}
        <div className="project-gallery">
          <h2>
            Project <span className="gradient-text">Gallery</span>
          </h2>

          <div className="project-gallery-grid">
            {project.gallery.map((image, index) => (
              <motion.div
                key={image}
                className="mobile-gallery-item"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="mobile-frame">
                  <div className="mobile-notch">
                    <span></span>
                  </div>

                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    loading="lazy"
                  />
                </div>

                <span className="gallery-caption">Screen {index + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;

import { motion } from "framer-motion";
import {
  Download,
  ArrowUpRight,
  Code2,
  Smartphone,
  Database,
} from "lucide-react";
import { Github, Linkedin } from "lucide-brands";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          {/* Left Content */}

          <motion.div
            className="hero-content"
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability-badge">
              <span className="status-dot"></span>
              Available for Opportunities
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              TM <span className="gradient-text">Manivannen</span>
            </h1>

            <h2>
              React Native Developer
              <span className="typing-text"> & MERN Stack Developer</span>
            </h2>

            <p className="hero-description">
              I build scalable mobile and web applications with modern
              JavaScript technologies, focusing on performance, clean
              architecture, and exceptional user experiences.
            </p>

            <div className="hero-buttons">
              <a href="/projects" className="primary-btn">
                View My Projects
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/Resume_TM_Manivannen_block.pdf"
                download
                className="secondary-btn"
              >
                Download Resume
                <Download size={18} />
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/ManiSowmiya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/manivannen-tm-589a6786/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Content */}

          <motion.div
            className="hero-visual"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-glow"></div>

            <div className="profile-card">
              <div className="profile-image">
                <img src={`${import.meta.env.BASE_URL}mani_photo.jpg`} alt="Manivannen" />
              </div>

              <div className="profile-info">
                <h3>TM Manivannen</h3>
                <p>Software Developer</p>
              </div>

              <div className="floating-card card-one">
                <Code2 size={22} />
                <span>React Native</span>
              </div>

              <div className="floating-card card-two">
                <Smartphone size={22} />
                <span>Mobile Apps</span>
              </div>

              <div className="floating-card card-three">
                <Database size={22} />
                <span>MERN Stack</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Skills Section */}
      <Skills />

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />
    </>
  );
}

export default Home;

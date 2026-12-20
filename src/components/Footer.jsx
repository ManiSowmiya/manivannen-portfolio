import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Code2, ArrowUp, ExternalLink } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" },
    { name: "Skills", path: "/#skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/#experience" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/ManiSowmiya",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/manivannen-tm-589a6786/",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        {/* Footer Main Content */}
        <div className="footer-main">
          {/* Brand Information */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="footer-logo">
              <Code2 size={27} />
              <span>
                Mani<span className="gradient-text">Dev</span>
              </span>
            </Link>

            <p>
              Building scalable mobile and web applications with modern
              JavaScript technologies. Focused on clean architecture,
              performance, and exceptional user experiences.
            </p>

            <Link to="/projects" className="footer-work-link">
              Explore My Work
              <ExternalLink size={16} />
            </Link>
          </motion.div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            {quickLinks.map((link) => (
              <Link key={link.name} to={link.path}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <h3>Connect With Me</h3>

            <p>
              Let's connect and discuss technology, development, and exciting
              opportunities.
            </p>

            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
                <ExternalLink size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {currentYear} TM Manivannen. All rights reserved.</p>

          <p>
            Designed & Developed with
            <span className="gradient-text"> React </span>
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

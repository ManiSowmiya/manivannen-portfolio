import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Code2 } from "lucide-react";
import { motion } from "framer-motion";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" },
    { name: "Skills", path: "/#skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/#experience" },
    // { name: "Contact", path: "/#contact" },
  ];

  // Handle smooth scrolling
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const sectionId = location.hash.substring(1);

      const timer = setTimeout(() => {
        const section = document.getElementById(sectionId);

        if (section) {
          const navbarOffset = 10;

          const sectionPosition =
            section.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top: sectionPosition - navbarOffset,
            behavior: "smooth",
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    }

    // Scroll to top when navigating to another page
    else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [location.pathname, location.hash]);

  // Check active navigation item
  const isActiveLink = (path) => {
    if (path.startsWith("/#")) {
      return location.pathname === "/" && location.hash === path.substring(1);
    }

    if (path === "/") {
      return location.pathname === "/" && !location.hash;
    }

    return location.pathname === path;
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        <Link to="/" className="logo">
          <Code2 size={28} />

          <span>
            Mani<span className="gradient-text">Dev</span>
          </span>
        </Link>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={() =>
                `nav-link ${isActiveLink(item.path) ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/#contact"
          className="nav-hire-btn"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk
        </Link>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </motion.nav>
  );
}

export default Navbar;

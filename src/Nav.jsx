import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const location = useLocation();
  const [activeLink, setActiveLink] = useState("/");

  /* ---------------- SCROLL TO TOP ---------------- */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const handleNavClick = (path) => {
    setActiveLink(path);
    setMenuOpen(false);
    scrollToTop();
  };

  /* ---------------- UPDATE ACTIVE LINK BASED ON URL ---------------- */
  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location]);

  /* ---------------- SCREEN SIZE CHECK ---------------- */
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth > 992);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Navigation links data
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/programs", label: "Programs" },
    { path: "/testimonials", label: "Testimonials" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbargyi">
      {/* LOGO */}
      <div className="navicondiv">
        <div className="navicon"></div>
        <Link to="/" className="navtext" onClick={() => handleNavClick("/")}>
          YDP International School
        </Link>
      </div>

      {/* DESKTOP NAV */}
      <div className="navselector">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={activeLink === link.path ? "active" : ""}
            onClick={() => handleNavClick(link.path)}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* BUTTON */}
      <div className="navbutton">
        <Link to="/contact" onClick={() => handleNavClick("/contact")}>
          <button>Enroll Now</button>
        </Link>
      </div>

      {/* HAMBURGER */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobilemenu ${menuOpen ? "show" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={activeLink === link.path ? "active" : ""}
            onClick={() => handleNavClick(link.path)}
          >
            {link.label}
          </Link>
        ))}

        <Link
          to="/contact"
          className={`mobilebtn ${activeLink === "/contact" ? "active" : ""}`}
          onClick={() => handleNavClick("/contact")}
        >
          Enroll Now
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
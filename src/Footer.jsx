import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  return (
    <footer className="hz-footer-wrapper">
      <div className="hz-footer-container">
        <div className="hz-footer-brand">
          <div className="hz-logo-area">
            <div className="hz-logo-icon"></div>
            <div className="hz-brand-name">
              <h2>YDP International School</h2>
            </div>
          </div>
          <p className="hz-brand-desc">
            Empowering students to achieve their educational dreams. Your
            success story starts here at YDP Academy.
          </p>
          <div className="hz-social-links">
            <a
              href="https://www.facebook.com/profile.php?id=100088682026378&mibextid=ZbWKwL"
              className="hz-social-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M240 363.3L240 576L356 576L356 363.3L442.5 363.3L460.5 265.5L356 265.5L356 230.9C356 179.2 376.3 159.4 428.7 159.4C445 159.4 458.1 159.8 465.7 160.6L465.7 71.9C451.4 68 416.4 64 396.2 64C289.3 64 240 114.5 240 223.4L240 265.5L174 265.5L174 363.3L240 363.3z" />
              </svg>
            </a>
            <a href="https://t.me/+4SlfVKTgrqxhNzU1" className="hz-social-btn">
              <svg
                role="img"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@ydpacademy?si=8auISo71JxiiUiLz"
              className="hz-social-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hz-footer-nav">
          <h3>Quick Links</h3>
          <ul className="hz-nav-list">
            <li>
              <Link to="/about" onClick={scrollToTop}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/programs" onClick={scrollToTop}>
                Programs
              </Link>
            </li>
            <li>
              <Link to="/testimonials" onClick={scrollToTop}>
                Testimonials
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={scrollToTop}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="hz-footer-nav">
          <h3>Our Programs</h3>
          <ul className="hz-nav-list">
            <li>
              <Link to="/programs" onClick={scrollToTop}>
                GED Preparation
              </Link>
            </li>
            <li>
              <Link to="/programs" onClick={scrollToTop}>
                Teacher Training
              </Link>
            </li>
            <li>
              <Link to="/programs" onClick={scrollToTop}>
                Online Courses
              </Link>
            </li>
            <li>
              <Link to="/programs" onClick={scrollToTop}>
                Campus Programs
              </Link>
            </li>
          </ul>
        </div>

        <div className="hz-footer-nav hz-footer-nav-contact">
          <h3>Contact Us</h3>
          <div className="hz-contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>Yangon</span>
          </div>
          <div className="hz-contact-item">
            <i className="fas fa-phone-alt"></i>
            <span>09444874007</span>
          </div>
          <div className="hz-contact-item">
            <i className="fas fa-envelope"></i>
            <span>ydp.academy@gmail.com</span>
          </div>
        </div>
      </div>

      <div className="hz-footer-bottom">
        <div className="hz-copyright">
          &copy; 2025 YDP Academy. All rights reserved.
        </div>
        <div className="hz-legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

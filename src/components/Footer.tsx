import React, { useEffect } from "react";
import "../Css/Footer.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer: React.FC = () => {
  useEffect(() => {
    const progressWrap = document.querySelector(".progress-wrap") as HTMLElement;
    const progressPath = document.querySelector(".progress-wrap path") as SVGPathElement;

    if (!progressPath) return;

    const pathLength = progressPath.getTotalLength();

    // Initial style setup
    progressPath.style.transition = "none";
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = `${pathLength}`;
    progressPath.getBoundingClientRect(); // Force reflow
    progressPath.style.transition = "stroke-dashoffset 10ms linear";

    const updateProgress = () => {
      const scroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pathLength - (scroll * pathLength) / height;
      progressPath.style.strokeDashoffset = `${progress}`;

      // Toggle visibility
      if (scroll > 50) {
        progressWrap?.classList.add("active-progress");
      } else {
        progressWrap?.classList.remove("active-progress");
      }
    };

    const scrollToTop = (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    updateProgress(); // On load
    window.addEventListener("scroll", updateProgress);
    progressWrap?.addEventListener("click", scrollToTop);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      progressWrap?.removeEventListener("click", scrollToTop);
    };
  }, []);

  useEffect(() => {
    AOS.init(); // Initialize AOS
  }, []);

  return (
    <footer className="footer-bg text-light pt-5">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* About Me */}
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="1000">
            <h5 className="footer-heading">About Me</h5>
            <p className="footer-text">
              Passionate about digital marketing, web development, photography, and video editing. Let's create something amazing together!
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="1200">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Home</a></li>
              <li><a href="#" className="footer-link">About</a></li>
              <li><a href="#" className="footer-link">Services</a></li>
              <li><a href="#" className="footer-link">Projects</a></li>
              <li><a href="#" className="footer-link">Contact Me</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-4 mb-4" data-aos="fade-up" data-aos-duration="1400">
            <h5 className="footer-heading">Follow Me</h5>
            <div className="social-icons d-flex justify-content-center justify-content-md-start">
              <a href="https://twitter.com/" className="social-link"><i className="fa-brands fa-twitter"></i></a>
              <a href="https://www.facebook.com/bobeen.chy.2025" className="social-link"><i className="fa-brands fa-facebook"></i></a>
              <a href="https://www.instagram.com/ghoul_inside7/" className="social-link"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://www.linkedin.com/in/babin-chaudhary-b0602b30a/" className="social-link"><i className="fa-brands fa-linkedin"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Progress Button */}
      <div className="progress-wrap" data-aos="fade-up" data-aos-duration="1500">
        <svg className="progress-circle" width="50" height="50">
          <path
            d="M25,5 a20,20 0 1,1 -0.1,0"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
        </svg>
        <i className="fa-solid fa-arrow-up"></i>
      </div>

      {/* Footer Bottom */}
      <div className="text-center p-3 footer-bottom" data-aos="" data-aos-duration="1500">
        <p className="mb-0">&copy; 2025 Designed and developed by Babin. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useEffect } from "react";
import Typed from "typed.js";
import "../Css/HeroSection.css";
import AboutSection from "./AboutSection";
import StatsSection from "./StatsSection";
import Services from "./Services";
import TestimonialSlider from "./TestimonialSlider";
import ContactForm from "./ContactForm";
import PortfolioGallery from "./PortfolioGallery";

const HeroSection: React.FC = () => {
  // Type effect
  useEffect(() => {
    const typed = new Typed("#element", {
      strings: [
        "Web Developer",
        "Web Designer",
        "Digital Marketer",
        "Photographer",
        "Video Editor",
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
      showCursor: false,
    });

    return () => typed.destroy();
  }, []);

  // Image shake logic using setInterval
  useEffect(() => {
    const shakeImage = () => {
      const img = document.getElementById("shakeImage");
      if (img) {
        const x = Math.random() * 4 - 2;
        const y = Math.random() * 4 - 2;
        img.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    const intervalId = setInterval(shakeImage, 500);

    return () => clearInterval(intervalId); // Clean up on unmount
  }, []);

  return (
    <>
      <div className="bg-image"></div>

      <section className="container d-flex align-items-center justify-content-center text-white vh-100">
        <div className="row text-center text-md-start w-100 parent-content">
          {/* Left Section */}
          <div className="col-md-6 d-flex flex-column justify-content-center left-section">
            <h1>
              Hey, My name is <span className="yellow">Babin</span>
            </h1>
            <h2 className="text-white">And I am a passionate</h2>
            <span id="element"></span>
            <br />
            <br />
            <a
              href="#"
              className="custom-btn"
              data-bs-toggle="modal"
              data-bs-target="#aboutModal"
            >
              View My CV
            </a>
          </div>

          {/* Right Section */}
          <div className="profile-img-wrapper">
            <div className="profile-img">
              <img
                src="/images/profile-img.JPG"
                alt="Profile"
                id="shakeImage"
              />
            </div>
            <div className="social">
              <a
                href="https://x.com/?lang=en"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a
                href="https://www.instagram.com/accounts/login/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a
                href="https://www.skype.com/en/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-skype"></i>
              </a>
              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <br />
      <div className="container">
        <hr className="hr" />
      </div>

      {/* Modal for CV */}
      <div
        className="modal fade"
        id="aboutModal"
        tabIndex={-1}
        aria-labelledby="aboutModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="aboutModalLabel">
                View My CV
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <img
                src="/images/resume.png"
                alt="Resume"
                style={{ height: "80vh", width: "100%", objectFit: "contain" }}
              />
            </div>
          </div>
        </div>
      </div>
      <AboutSection></AboutSection>
      <StatsSection></StatsSection>
      <Services></Services>
      <PortfolioGallery></PortfolioGallery>
      <TestimonialSlider></TestimonialSlider>
      <ContactForm></ContactForm>
    </>
  );
};

export default HeroSection;

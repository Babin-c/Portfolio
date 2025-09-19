import React, { useEffect } from "react";
import "../Css/AboutSection.css";

const AboutSection: React.FC = () => {
  // Fade-in scroll animation
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const checkVisibility = () => {
      elements.forEach((element) => {
        const position = element.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
          element.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", checkVisibility);
    checkVisibility();

    return () => window.removeEventListener("scroll", checkVisibility);
  }, []);

  // Skill bar animation
  useEffect(() => {
    const skillBars = document.querySelectorAll(".skill-fill");

    skillBars.forEach((bar) => {
      const percentageAttr = bar.getAttribute("data-percent");
      const percentage = percentageAttr ? parseInt(percentageAttr) : 0;
      const counter = bar.nextElementSibling as HTMLElement;
      let width = 0;

      const interval = setInterval(() => {
        if (width >= percentage) {
          clearInterval(interval);
        } else {
          width++;
          (bar as HTMLElement).style.width = `${width}%`;
          if (counter) counter.textContent = `${width}%`;
        }
      }, 20);
    });
  }, []);

  return (
    <div className="container wrapper1 fade-in">
      <h1>About Me</h1>

      {/* About Section */}
      <section className="my-5 fade-in" id="about-section">
        <div className="row align-items-center">
          <div className="col-md-6 text-center">
            <div className="image-container">
              <img
                src="/images/profile-img.JPG"
                className="img-fluid rounded-circle"
                alt="Your Photo"
              />
            </div>
          </div>
          <div className="col-md-6 para1">
            <h2>About Me</h2>
            <p>
              Hello! I'm <strong>Babin Chaudhary</strong>, a passionate Digital
              Marketer, Web Developer, and Photographer.
            </p>
            <p>
              I specialize in creating engaging websites, optimizing online
              presence, and capturing stunning visuals. With a strong background
              in web development and design, I help businesses build their brand
              identity and grow online.
            </p>
            <a href="#" className="btn btn-primary">
              View My Works
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="my-5 fade-in" id="skills-section">
        <h3 className="ms-3 mb-5">My Skills</h3>
        <div className="container">
          <div className="mb-3">
            <h5 className="text-light">Web Development</h5>
            <div className="skill-bar">
              <div className="skill-fill" data-percent="90"></div>
              <span className="skill-percentage">0%</span>
            </div>
          </div>
          <div className="mb-3">
            <h5 className="text-light">Digital Marketing</h5>
            <div className="skill-bar">
              <div className="skill-fill" data-percent="85"></div>
              <span className="skill-percentage">0%</span>
            </div>
          </div>
          <div className="mb-3">
            <h5 className="text-light">Photography & Video Editing</h5>
            <div className="skill-bar">
              <div className="skill-fill" data-percent="80"></div>
              <span className="skill-percentage">0%</span>
            </div>
          </div>
        </div>
      </section>
      <br />
      <div className="container">
        <hr className="hr" />
      </div>
    </div>
  );
};

export default AboutSection;

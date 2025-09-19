import React, { useEffect } from "react";
import "../Css/Services.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Services: React.FC = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="container services-container">
      <section className="second section">
        <span className="text-grey" data-aos="fade-up">What services I offer</span>
        <h1 className="heading1" data-aos="fade-up" data-aos-delay="100">Services</h1>

        <div className="box" data-aos="fade-up" data-aos-delay="200">
          <div className="container portfolio-section">

            <div className="portfolio-rope"></div>

            <div className="row">
              <div className="col-md-6" id="digital-marketing" data-aos="flip-left">
                <div className="portfolio-item">
                  <div className="hanging-bullet"></div>
                  <img
                    className="pngs"
                    src="/images/digital-marketing.png"
                    alt="Digital Marketing"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                  />
                  <h2>Digital Marketing</h2>
                  <p>
                    Experienced in SEO, PPC, and Social Media Marketing.
                  </p>
                </div>
              </div>

              <div className="col-md-6" id="web-development" data-aos="flip-left">
                <div className="portfolio-item">
                  <div className="hanging-bullet"></div>
                  <img
                    className="pngs"
                    src="/images/web-developer.png"
                    alt="Web Development"
                    data-aos="zoom-in"
                    data-aos-delay="400"
                  />
                  <h2>Web Development</h2>
                  <p>
                    Building responsive and dynamic websites using modern
                    technologies.
                  </p>
                </div>
              </div>
            </div>

            <div className="row mt-4">
              <div className="col-md-6" id="photography" data-aos="flip-left">
                <div className="portfolio-item">
                  <div className="hanging-bullet"></div>
                  <img
                    className="pngs"
                    src="/images/photography.png"
                    alt="Photography"
                    data-aos="zoom-in"
                    data-aos-delay="500"
                  />
                  <h2>Photography</h2>
                  <p>
                    Capturing stunning visuals with professional photography
                    techniques.
                  </p>
                </div>
              </div>

              <div className="col-md-6" id="web-design" data-aos="flip-left">
                <div className="portfolio-item">
                  <div className="hanging-bullet"></div>
                  <img
                    className="pngs"
                    src="/images/web-design.png"
                    alt="Web Design"
                    data-aos="zoom-in"
                    data-aos-delay="600"
                  />
                  <h2>Web Design</h2>
                  <p>
                    Creating user-friendly and aesthetically pleasing web
                    designs.
                  </p>
                </div>
              </div>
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

export default Services;

import React, { useEffect } from "react";
import "../Css/StatsSection.css";
import AOS from "aos";
import "aos/dist/aos.css";

const StatsSection: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation should happen only once while scrolling
    });

    const counters = document.querySelectorAll<HTMLElement>(".counter");

    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target")!;
      const speed = target / 200;

      const updateCount = () => {
        const current = +counter.innerText;

        if (current < target) {
          counter.innerText = `${Math.ceil(current + speed)}`;
          setTimeout(updateCount, 50); // Slower effect
        } else {
          counter.innerText = `${target}`;
        }
      };

      updateCount();
    });
  }, []);

  return (
    <div className="inf">
      <div className="info" data-aos="fade-up">
        <div className="smily">
          <i className="fa-regular fa-face-smile"></i>
        </div>
        <h1 className="counter" data-target="232">0</h1>
        <span>Happy Clients</span>
        <p>Satisfied clients worldwide</p>
      </div>

      <div className="info" data-aos="fade-up" data-aos-delay="100">
        <div className="smily">
          <i className="fa-solid fa-address-book"></i>
        </div>
        <h1 className="counter" data-target="521">0</h1>
        <span>Projects</span>
        <p>Successfully completed projects</p>
      </div>

      <div className="info" data-aos="fade-up" data-aos-delay="200">
        <div className="smily">
          <i className="fa-solid fa-headphones"></i>
        </div>
        <h1 className="counter" data-target="1453">0</h1>
        <span>Hours of Support</span>
        <p>24/7 customer support</p>
      </div>

      <div className="info" data-aos="fade-up" data-aos-delay="300">
        <div className="smily">
          <i className="fa-solid fa-users"></i>
        </div>
        <h1 className="counter" data-target="32">0</h1>
        <span>Hard Workers</span>
        <p>Dedicated team members</p>
      </div>

      <br />
      <div className="container">
        <hr className="hr" />
      </div>
    </div>
  );
};

export default StatsSection;

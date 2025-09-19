import React, { useState, useEffect } from 'react';
import '../Css/TestimonialSlider.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

type Testimonial = {
  name: string;
  title: string;
  text: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Manoj Khanal',
    title: 'Senior Developer',
    text: 'This service was amazing! We saw results within weeks.',
    image: '/images/photography1.JPG',
  },
  {
    name: 'Manoram Regmi',
    title: 'IT Professional',
    text: 'A truly professional experience. Highly recommended!',
    image: '/images/photography2.JPG',
  },
  {
    name: 'Sudip Oli',
    title: 'Graphic Designer',
    
    text: 'They brought my vision to life with incredible creativity.',
    image: '/images/photography3.jpg',
  },
  {
    name: 'Dhiraj Dhant',
    title: 'Product Manager',
    text: 'Exceeded expectations! Everything was top-notch.',
    image: '/images/web design1.webp',
  },
  {
    name: 'Min Bogati',
    title: 'Senior Developer',
    text: 'Beautiful design and smooth collaboration throughout.',
    image: '/images/profile.jpg',
  },
];

const TestimonialSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  useEffect(() => {
    AOS.init(); // Initialize AOS
    const interval = setInterval(nextSlide, 5000); // Auto-slide every 5 sec
    return () => clearInterval(interval);
  }, []);

  const getVisibleTestimonials = () => {
    return [
      testimonials[index],
      testimonials[(index + 1) % testimonials.length],
      testimonials[(index + 2) % testimonials.length],
    ];
  };

  return (
    <div className="testimonial-section container mt-5">
      <h1 className="main-heading" data-aos="fade-up" data-aos-duration="1000">
        What My Clients Say
      </h1>
      <div className="slider-container">
        {getVisibleTestimonials().map((t, i) => (
          <div
            className="testimonial-card"
            key={i}
            data-aos="zoom-in"
            data-aos-delay={`${i * 200}`}
            data-aos-duration="800"
          >
            <img
              src={t.image}
              alt={`${t.name} photo`}
              data-aos="flip-left"
              data-aos-duration="1000"
            />
            <h3>{t.name}</h3>
            <h4>{t.title}</h4>
            <p>"{t.text}"</p>
          </div>
        ))}
      </div>
      <br />
      <div className="container">
        <hr className="hr" />
      </div>
    </div>
  );
};

export default TestimonialSlider;

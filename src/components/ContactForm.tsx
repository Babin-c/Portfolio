import React, { useState, useEffect } from "react";
import "../Css/ContactForm.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

const ContactForm: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
    setErrors({ ...errors, [e.target.id]: "" }); // Clear error as user types
  };

  const validate = () => {
    const newErrors = {
      name: form.name ? "" : "Name is required",
      email: form.email.includes("@") ? "" : "Valid email is required",
      subject: form.subject ? "" : "Subject is required",
      message: form.message ? "" : "Message is required",
    };
    setErrors(newErrors);
    return Object.values(newErrors).every((error) => error === "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert("Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  };

  useEffect(() => {
    AOS.init(); // Initialize AOS
  }, []);

  return (
    <>
      <div className="container mt-5">
        <h1 className="contact-heading" data-aos="fade-up" data-aos-duration="1000">
          Contact
        </h1>
      </div>
      <div className="container contact-container">
        <div className="contact-left" data-aos="fade-right" data-aos-duration="1000">
          <img src="/images/profile.JPG" alt="Your Photo" />
        </div>
        <div className="contact-right" data-aos="fade-left" data-aos-duration="1000">
          <h2 className="fw-bold">Get In Touch</h2>
          <form onSubmit={handleSubmit} data-aos="zoom-in" data-aos-duration="1000">
            <div className="input-group">
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <label htmlFor="name">Name</label>
              <span className="error">{errors.name}</span>
            </div>

            <div className="input-group">
              <input
                type="email"
                id="email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Email</label>
              <span className="error">{errors.email}</span>
            </div>

            <div className="input-group">
              <input
                type="text"
                id="subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
              <label htmlFor="subject">Subject</label>
              <span className="error">{errors.subject}</span>
            </div>

            <div className="input-group">
              <textarea
                id="message"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
              <label htmlFor="message">Message</label>
              <span className="error">{errors.message}</span>
            </div>

            <button type="submit" data-aos="flip-up" data-aos-duration="1000">
              Send Message
            </button>
          </form>
        </div>
      </div>
      <br />
      <div className="container">
        <hr className="hr" />
      </div>
    </>
  );
};

export default ContactForm;

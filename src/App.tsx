import React from "react";
import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import StatsSection from "./components/StatsSection";
import Services from "./components/Services";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import TestimonialSlider from "./components/TestimonialSlider";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PortfolioGallery from "./components/PortfolioGallery";

function App() {
  return (
    <div className="App">
      <Navbar></Navbar>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HeroSection></HeroSection>}></Route>
          <Route path="/about" element={<AboutSection></AboutSection>}></Route>
          <Route path="/gallery" element={<PortfolioGallery></PortfolioGallery>}></Route>
          <Route path="/services" element={<Services></Services>}></Route>
          <Route path="/contact" element={<ContactForm></ContactForm>}></Route>
        

        </Routes>
      </BrowserRouter>
      {/* <HeroSection></HeroSection> */}
      {/* <AboutSection></AboutSection>
      <StatsSection></StatsSection>
      <Services></Services>
      <PortfolioGallery></PortfolioGallery>
      <TestimonialSlider></TestimonialSlider>
      <ContactForm></ContactForm> */}
      <Footer></Footer>
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/PortfolioGallery.css";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, title: "Website Project", category: "Web", imageUrl: "/images/web-dev1.jpg" },
  { id: 2, title: "Nature Shot", category: "Photography", imageUrl: "/images/photography3.jpg" },
  { id: 3, title: "Web Design", category: "Design", imageUrl: "/images/web design1.webp" },
  { id: 4, title: "Wildlife Photoshoot", category: "Photography", imageUrl: "/images/Photography1.JPG" },
  { id: 5, title: "Web Design", category: "Design", imageUrl: "/images/web-design2.jpg" },
  { id: 6, title: "Bird Shot", category: "Photography", imageUrl: "/images/photography2.jpg" },
  { id: 7, title: "Web design", category: "Web", imageUrl: "/images/web-design2.jpg" },
  { id: 8, title: "Website project", category: "Web", imageUrl: "/images/web-dev2.jpg" },
];

const categories = ["All", "Web", "Photography", "Design"];

const PortfolioGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const filteredItems = selectedCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  // Function to open image in a new tab
  const openImage = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="portfolio-container container ">
      <h1 className="title" data-aos="fade-down">Gallery Section</h1>
      
      <div className="filter-buttons" data-aos="fade-up">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredItems.map(item => (
          <div
            key={item.id}
            className="gallery-item"
            data-aos="zoom-in"
            onClick={() => openImage(item.imageUrl)}
            style={{ cursor: "pointer" }}
          >
            <img src={item.imageUrl} alt={item.title} className="gallery-img" />
            <div className="overlay">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>
          </div>
        ))}
      </div>

      <br />
      <div className="container">
        <hr className="hr" />
      </div>
    </div>
  );
}

export default PortfolioGallery;

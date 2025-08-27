import React, { useState, useEffect } from "react";
import "./App.css";

// Import your images from myassets folder
import Logo from "./myassets/customcoatingstransp.png";
import InteriorPainting from "./myassets/interiorpaint2.jpg";
import ConcretePolishing from "./myassets/concretepolishing1.jfif";
import FloorCoating from "./myassets/floorcoating1.jfif";

export default function App() {
  const testimonials = [
    {
      text: "Custom Coating will continue to be one of our primary choices for professional painting projects. They are prompt, easy to work with and safety conscious. They have handled jobs large and small with professionalism and enthusiasm. Their crew members are polite and are 100% focused on their tasks. Their supervisors are knowledgeable and task oriented. It is always a pleasure to engage with Custom Coatings and I would endorse them without hesitation.",
      author: "Dennis McKaskey - Siemens - Process Engineer"
    },
    {
      text: "We have been using Custom Coatings for several years now. They have helped on a multitude of projects indoors and out, floors and walls. Their team always shows up prepared to execute the job, any job, at a high level. Every time I use them, regardless of the nature of the job, their team is extremely proficient, timely, and courteous. It is a pleasure to be able to trust a company the way we trust Custom Coatings.",
      author: "Mark Kale - Lake Norman Marina - Owner"
    },
    {
      text: "My experiences with Custom Coatings are always top notch! Your team is quick to schedule a site visit, turns around an estimate for the work within days of that visit and the crew are on time, good to communicate throughout the job and someone always follows up to ensure completeness!",
      author: "Amanda Caudle - UNCC - Assistant Director of Business Affairs"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const handlePrev = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <img src={Logo} alt="Custom Coatings Logo" className="hero-logo" />
          <h1>Winter Coating Specials</h1>
          <p>
            Beat the winter rush! Save on premium coating services. Professional
            results that protect your surfaces year-round!
          </p>
          <div className="cta-buttons">
            <a href="#services" className="btn-primary">
              View Services
            </a>
            <a href="#contact" className="btn-secondary">
              Get a Quote
            </a>
          </div>
          <p className="hero-subtext">Custom Coatings Inc.</p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <h2>Our Winter Specials</h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>Interior Painting</h3>
            <img
              src={InteriorPainting}
              alt="Interior Painting"
              className="service-photo"
            />
          </div>
          <div className="service-card">
            <h3>Concrete Polishing</h3>
            <img
              src={ConcretePolishing}
              alt="Concrete Polishing"
              className="service-photo"
            />
          </div>
          <div className="service-card">
            <h3>Floor Coating</h3>
            <img
              src={FloorCoating}
              alt="Floor Coating"
              className="service-photo"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Customers Say:</h2>
        <div className="testimonial-card">
          <p>"{testimonials[currentTestimonial].text}"</p>
          <span>- {testimonials[currentTestimonial].author}</span>
        </div>
        <div className="testimonial-controls">
          <button onClick={handlePrev}>&larr;</button>
          <button onClick={handleNext}>&rarr;</button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h3 className="contact-pretitle">Ready to Save This Winter?</h3>
        <h2>
          Contact us to get your free estimate and secure your winter discount
        </h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="tel" placeholder="Your Phone Number" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>📍 1101 Keisler Rd SE, Conover, NC 28613</p>
        <p>📞 828.326.0953 | ✉ info@customcoatings.com</p>
        <p>
          &copy; {new Date().getFullYear()} Custom Coatings Inc. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

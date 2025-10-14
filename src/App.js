import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🏥 HealthCare Hospital</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/departments">Departments</Link></li>
        <li><Link to="/doctors">Doctors</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <section className="page home">
      <h1>Welcome to HealthCare Hospital</h1>
      <p>
        Providing advanced healthcare with compassion and innovation for over 25 years.
      </p>
      <button>Book Appointment</button>
    </section>
  );
}

function About() {
  return (
    <section className="page about">
      <h1>About Us</h1>
      <p>
        HealthCare Hospital is a trusted name in medical excellence, offering modern facilities,
        specialized care, and experienced doctors dedicated to your well-being.
      </p>
    </section>
  );
}

function Departments() {
  const departments = [
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Dermatology",
    "Emergency",
  ];
  return (
    <section className="page departments">
      <h1>Our Departments</h1>
      <div className="cards">
        {departments.map((dept) => (
          <div key={dept} className="card">
            <h3>{dept}</h3>
            <p>
              Our {dept} department provides specialized care with expert doctors and modern facilities.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Doctors() {
  const doctors = [
    { name: "Dr. Ramesh Kumar", field: "Cardiologist" },
    { name: "Dr. Priya Singh", field: "Neurologist" },
    { name: "Dr. Arjun Mehta", field: "Orthopedic Surgeon" },
  ];
  return (
    <section className="page doctors">
      <h1>Our Doctors</h1>
      <div className="cards">
        {doctors.map((doc) => (
          <div key={doc.name} className="card">
            <img src="https://via.placeholder.com/120" alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.field}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="page contact">
      <h1>Contact Us</h1>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} HealthCare Hospital — All Rights Reserved</p>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
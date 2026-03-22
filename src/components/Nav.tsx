"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="nav" style={scrolled ? { boxShadow: "0 1px 16px rgba(0,0,0,0.06)" } : {}}>
      <div className="nav-brand">
        <span className="nav-name">Creative Portfolio</span>
        <span className="nav-title">Head of Creative · SaaS Security</span>
      </div>
      <ul className="nav-links">
        <li><a href="#projects">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact" className="nav-cta">Get in touch</a></li>
      </ul>
    </nav>
  );
}

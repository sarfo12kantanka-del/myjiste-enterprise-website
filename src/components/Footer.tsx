import { MapPin, Phone, Snowflake } from "lucide-react";
import { Link } from "react-router-dom";
import { business } from "../config/business";
import { services } from "../data/services";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <img src="./images/logo.jpeg" alt="" />
            <span>{business.name}</span>
          </Link>
          <p>
            Air-conditioning services focused on comfort, quality workmanship,
            and reliable service in Kumasi.
          </p>
          <strong className="footer-slogan">{business.slogan}</strong>
        </div>
        <div>
          <h2>Quick links</h2>
          <ul className="footer-links">
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/services">Our services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul className="footer-links">
            {services.slice(0, 4).map((service) => (
              <li key={service.title}>
                <Link to="/services">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-contact">
          <h2>Get in touch</h2>
          <a href={business.phoneLink}>
            <Phone size={17} aria-hidden="true" /> {business.phone}
          </a>
          <span><MapPin size={17} aria-hidden="true" /> {business.location}</span>
          <a
            href={business.whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <Snowflake size={17} aria-hidden="true" /> WhatsApp us
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
        <span>{business.supportingPhrase}</span>
      </div>
    </footer>
  );
}

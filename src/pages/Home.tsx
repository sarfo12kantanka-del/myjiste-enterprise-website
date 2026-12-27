import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Clock3,
  ShieldCheck,
  ThumbsUp,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import { CallToAction } from "../components/CallToAction";
import { ServiceCard } from "../components/ServiceCard";
import { business } from "../config/business";
import { services } from "../data/services";

const strengths = [
  { label: "Skilled & experienced technicians", icon: BadgeCheck },
  { label: "Quality workmanship", icon: Wrench },
  { label: "Affordable prices", icon: ThumbsUp },
  { label: "On-time service", icon: Clock3 },
  { label: "Customer satisfaction guarantee", icon: ShieldCheck },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo" aria-hidden="true" />
        <div className="container hero-inner">
          <span className="hero-photo-label">Supplied AC comfort photo</span>
          <div className="hero-copy">
            <span className="hero-kicker">
              <span className="kicker-dot" /> {business.location} · AC experts
            </span>
            <h1>Professional Air Conditioning Services in Kumasi</h1>
            <p className="hero-lead">
              Enjoy reliable cooling solutions with skilled technicians,
              quality workmanship, and affordable service.
            </p>
            <p className="hero-slogan">{business.slogan}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/services">
                Explore our services <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button-outline-light" to="/contact">
                Contact us
              </Link>
            </div>
            <a
              className="hero-whatsapp"
              href={business.whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              Message us on WhatsApp <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon"><BadgeCheck size={23} /></span>
            <span><strong>Comfort, made simple.</strong><small>{business.secondarySlogan}</small></span>
          </div>
          <button
            className="scroll-cue"
            type="button"
            onClick={() =>
              document.getElementById("services-preview")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "auto"
                  : "smooth",
              })
            }
          >
            Scroll to explore <ArrowDown size={15} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="trust-strip" aria-label="Company highlights">
        <div className="container trust-inner">
          <span><BadgeCheck size={18} /> Skilled technicians</span>
          <span><Wrench size={18} /> Quality workmanship</span>
          <span><Clock3 size={18} /> On-time service</span>
          <span><ShieldCheck size={18} /> Satisfaction guaranteed</span>
        </div>
      </section>

      <section className="section section-pale" id="services-preview">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">What we do</span>
              <h2>Cooling help for every space</h2>
              <p>From a new installation to routine care, we’re here to help.</p>
            </div>
            <Link to="/services" className="text-link heading-link">
              All services <ArrowRight size={17} />
            </Link>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-preview">
          <div className="about-copy">
            <span className="eyebrow">Your comfort, our priority</span>
            <h2>A dependable team for your cooling needs.</h2>
            <p>
              MYJISTE ENTERPRISE provides air-conditioning services with a
              focus on comfort, reliable service, and quality workmanship.
              Whether it’s your home or office, we’re ready to help you keep
              things cool.
            </p>
            <ul className="check-list">
              {strengths.slice(0, 4).map((strength) => (
                <li key={strength.label}><BadgeCheck size={18} /> {strength.label}</li>
              ))}
            </ul>
            <Link className="button button-dark" to="/about">
              More about us <ArrowRight size={17} />
            </Link>
          </div>
          <aside className="home-comfort-card">
            <span className="eyebrow eyebrow-light">MYJISTE ENTERPRISE</span>
            <h3>{business.slogan}</h3>
            <p>{business.secondarySlogan}</p>
            <Link to="/contact" className="text-link">
              Talk to our team <ArrowRight size={17} />
            </Link>
          </aside>
        </div>
      </section>

      <div className="container cta-wrap"><CallToAction /></div>
    </>
  );
}

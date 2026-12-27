import { MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { PageHeading } from "../components/PageHeading";
import { business } from "../config/business";

export default function Contact() {
  return (
    <>
      <div className="page-top">
        <div className="container">
          <PageHeading
            eyebrow="Contact"
            title="Let’s talk about your cooling needs."
            description="Call or WhatsApp MYJISTE ENTERPRISE in Kumasi. We’ll be glad to hear from you."
          />
        </div>
      </div>
      <section className="section section-pale">
        <div className="container contact-layout">
          <div className="contact-details">
            <span className="eyebrow">Get in touch</span>
            <h2>We’re just a call away.</h2>
            <p>
              Reach out to discuss AC installation, repair, maintenance, or
              another air-conditioning service.
            </p>
            <a className="contact-method" href={business.phoneLink}>
              <span><Phone size={21} /></span>
              <span><small>Call us</small><strong>{business.phone}</strong></span>
            </a>
            <a
              className="contact-method"
              href={business.whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <span><MessageCircle size={21} /></span>
              <span><small>WhatsApp</small><strong>Send us a message</strong></span>
            </a>
            <div className="contact-method">
              <span><MapPin size={21} /></span>
              <span><small>Location</small><strong>{business.location}</strong></span>
            </div>
            <div className="contact-tip">
              <strong>Prefer a quick message?</strong>
              <p>Fill out the form and continue to WhatsApp with your inquiry prefilled.</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

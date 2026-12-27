import { ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { business } from "../config/business";

export function CallToAction() {
  return (
    <section className="cta-panel">
      <div>
        <span className="eyebrow eyebrow-light">Need a cooler space?</span>
        <h2>Let’s get your comfort sorted.</h2>
        <p>Talk to MYJISTE ENTERPRISE about your air-conditioning needs.</p>
      </div>
      <div className="cta-actions">
        <a className="button button-white" href={business.phoneLink}>
          <Phone size={17} aria-hidden="true" /> Call now
        </a>
        <a
          className="button button-outline-light"
          href={business.whatsappLink}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

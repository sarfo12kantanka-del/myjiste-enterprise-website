import { ArrowRight, MessageCircle } from "lucide-react";
import { CallToAction } from "../components/CallToAction";
import { PageHeading } from "../components/PageHeading";
import { business } from "../config/business";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <div className="page-top">
        <div className="container">
          <PageHeading
            eyebrow="Our services"
            title="Air-conditioning care, made simple."
            description="Explore AC installation, repair, maintenance, and more from MYJISTE ENTERPRISE in Kumasi."
          />
        </div>
      </div>
      <section className="section section-pale">
        <div className="container service-detail-list">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                className={`service-detail${index % 2 ? " reverse" : ""}`}
                key={service.title}
              >
                <div className="service-detail-image">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                  />
                  <span className="image-tag">{service.imageLabel}</span>
                </div>
                <div className="service-detail-copy">
                  <span className="icon-tile"><Icon size={23} /></span>
                  <span className="eyebrow">Service {String(index + 1).padStart(2, "0")}</span>
                  <h2>{service.title}</h2>
                  <p>{service.details}</p>
                  <div className="detail-actions">
                    <a className="button button-primary" href={business.phoneLink}>
                      Request service <ArrowRight size={17} />
                    </a>
                    <a
                      className="button button-whatsapp"
                      href={`${business.whatsappLink}?text=${encodeURIComponent(`Hello ${business.name}, I would like to ask about ${service.title}.`)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={17} /> WhatsApp inquiry
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <div className="container cta-wrap"><CallToAction /></div>
    </>
  );
}

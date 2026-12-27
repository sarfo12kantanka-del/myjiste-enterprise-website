import {
  BadgeCheck,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { CallToAction } from "../components/CallToAction";
import { PageHeading } from "../components/PageHeading";
import { business } from "../config/business";

const values = [
  {
    title: "Quality workmanship",
    text: "Careful service and attention to the work at hand.",
    icon: Wrench,
  },
  {
    title: "Reliable service",
    text: "A practical, customer-focused approach to each request.",
    icon: BadgeCheck,
  },
  {
    title: "Customer comfort",
    text: "Your comfort and satisfaction remain central to our service.",
    icon: HeartHandshake,
  },
  {
    title: "Professional care",
    text: "Respect for your space and the equipment we service.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <>
      <div className="page-top">
        <div className="container">
          <PageHeading
            eyebrow="About MYJISTE ENTERPRISE"
            title="Cooling comfort, with care."
            description="A Kumasi-based air-conditioning services business focused on reliable service, quality workmanship, and customer comfort."
          />
        </div>
      </div>
      <section className="section">
        <div className="container about-story">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2>Comfort is at the heart of what we do.</h2>
            <p>
              {business.name} provides air-conditioning services in{" "}
              {business.location}. We help customers with AC installation,
              repair, maintenance, gas refill and leak checks, and service for
              different types of AC units.
            </p>
            <p>
              We believe good service starts with understanding what you need.
              Our approach is to provide practical support with quality
              workmanship and a focus on your comfort.
            </p>
            <div className="slogan-card">
              <Sparkles size={20} />
              <span><strong>{business.slogan}</strong><small>{business.secondarySlogan}</small></span>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container">
          <div className="section-heading centered-heading">
            <div>
              <span className="eyebrow">What matters to us</span>
              <h2>How we approach every service</h2>
            </div>
          </div>
          <div className="values-grid">
            {values.map(({ title, text, icon: Icon }) => (
              <article className="value-card" key={title}>
                <span className="icon-tile"><Icon size={23} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container commitment">
          <div className="commitment-mark"><ShieldCheck size={40} /></div>
          <div>
            <span className="eyebrow">Our commitment</span>
            <h2>Your comfort comes first.</h2>
            <p>
              We’re committed to customer satisfaction through attentive
              service and workmanship you can feel good about. Reach out to
              discuss the cooling support you need.
            </p>
          </div>
        </div>
      </section>
      <div className="container cta-wrap"><CallToAction /></div>
    </>
  );
}

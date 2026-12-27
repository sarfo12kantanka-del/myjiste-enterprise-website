import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="service-card">
      <span className="icon-tile" aria-hidden="true">
        <Icon size={23} strokeWidth={1.8} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link to="/services" className="text-link">
        Learn more <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

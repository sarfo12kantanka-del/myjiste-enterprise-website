import { MessageCircle, Phone } from "lucide-react";
import { business } from "../config/business";

export function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Quick contact">
      <a
        className="floating-call"
        href={business.phoneLink}
        aria-label={`Call ${business.name}`}
      >
        <Phone size={19} aria-hidden="true" />
      </a>
      <a
        className="floating-whatsapp"
        href={business.whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${business.name} on WhatsApp`}
      >
        <MessageCircle size={21} aria-hidden="true" />
      </a>
    </div>
  );
}

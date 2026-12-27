import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { business } from "../config/business";
import { services } from "../data/services";

export function ContactForm() {
  const [service, setService] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const inquiry = [
      `Hello ${business.name},`,
      "",
      `My name is ${name}.`,
      `My phone number is ${phone}.`,
      `Service required: ${service}.`,
      `Message: ${message}`,
    ].join("\n");
    const url = `${business.whatsappLink}?text=${encodeURIComponent(inquiry)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Send an inquiry</h2>
      <p>
        Your details will be added to a WhatsApp message for you to review and
        send.
      </p>
      <label>
        Full name
        <input
          autoComplete="name"
          name="name"
          placeholder="Your name"
          required
        />
      </label>
      <label>
        Phone number
        <input
          autoComplete="tel"
          name="phone"
          type="tel"
          placeholder="Your phone number"
          required
        />
      </label>
      <label>
        Service required
        <select
          name="service"
          required
          value={service}
          onChange={(event) => setService(event.target.value)}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((item) => (
            <option key={item.title} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea
          name="message"
          placeholder="Tell us a little about what you need"
          rows={4}
          required
        />
      </label>
      <button className="button button-primary form-submit" type="submit">
        Continue to WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}

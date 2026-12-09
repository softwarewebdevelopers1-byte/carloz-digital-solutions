import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Linkedin,
  Github,
} from "lucide-react";
import { company } from "../data/company";
import EnquiryForm from "../components/contact/EnquiryForm";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section section--light contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <SectionHeading
            eyebrow="Start a conversation"
            title="Tell us what you want to build."
            intro="Share your goals and constraints. We will respond with a clear next step."
          />
          <ul className="contact__details">
            <li>
              <Mail size={18} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <Phone size={18} />
              <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
                {company.phone}
              </a>
            </li>
            <li>
              <MessageCircle size={18} />
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp · {company.whatsappDisplay}
              </a>
            </li>
            <li>
              <MapPin size={18} />
              <span>{company.location}</span>
            </li>
            <li>
              <Linkedin size={18} />
              <a
                href={company.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <Github size={18} />
              <a
                href={company.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
        <Reveal className="contact__form-wrap" variant="right">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}

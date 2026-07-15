import { Mail, MapPin, Linkedin, Github } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";
import { profile } from "../../data/profile";

export default function Contact() {
  const cards = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Linkedin, label: "LinkedIn", value: "/dhinagaran-r-330168259", href: profile.linkedin },
    { icon: Github, label: "GitHub", value: "/Dhinagaran", href: profile.github },
  ];

  return (
    <section id="contact" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="CONTACT · 004_connect.js"
          title="Let's build something reliable."
          description="Open to backend, full-stack, and AI-integration roles. Reach out directly or send a message below."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.4fr_0.6fr]">
          <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-1">
            {cards.map((c, i) => (
              <ContactInfoCard key={c.label} {...c} index={i} />
            ))}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

import { Github, Linkedin, Mail, Phone } from "lucide-react";

const email = "rehmanmcpe12@gmail.com";

const links = [
  { icon: Phone, label: "+92 331 2356900", href: "tel:+923312356900" },
  { icon: Github, label: "GitHub", href: "https://github.com/Abdullrehman18", external: true },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/AbdullRehman", external: true },
];

export const ContactSection = () => (
  <section id="contact" data-shot="contact" className="chapter" aria-labelledby="contact-title">
    <div className="panel">
      <h2 id="contact-title" className="panel-title">
        Let&apos;s work together
      </h2>
      <p className="leading-relaxed">
        I&apos;m based in Karachi. If you think I&apos;d fit your team, email me and I&apos;ll get back to you.
      </p>
      <a href={`mailto:${email}?subject=Job%20opportunity`} className="button-primary mt-6 w-full">
        <Mail size={19} aria-hidden="true" />
        Email me
      </a>
      <p className="mt-3 break-all select-all">{email}</p>
      <ul className="mt-4 flex flex-wrap gap-x-5 border-t border-border pt-3">
        {links.map(({ icon: Icon, label, href, external }) => (
          <li key={label}>
            <a
              href={href}
              className="text-link"
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

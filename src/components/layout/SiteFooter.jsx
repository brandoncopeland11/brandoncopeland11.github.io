import { profile } from "../../data/profile.js";

const LINKEDIN_PATH =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27ZM5.33 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: "alternate_email",
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/brandonscopeland/",
    iconPath: LINKEDIN_PATH,
    external: true,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: profile.resumeUrl,
    icon: "download",
    external: true,
  },
];

function FooterMeta() {
  return (
    <div className="site-footer__meta">
      <p>© {new Date().getFullYear()} Brandon Copeland. All rights reserved.</p>
      <p className="site-footer__cursor-credit">
        <span aria-hidden="true">👾</span> Built using Figma, Cursor, Claude and too much coffee
      </p>
    </div>
  );
}

function ContactCard({ label, value, href, icon, iconPath, external }) {
  return (
    <a
      className="contact-card"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {iconPath ? (
        <span className="contact-card__logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" role="img" focusable="false">
            <path d={iconPath} />
          </svg>
        </span>
      ) : (
        <span className="material-symbols-outlined contact-card__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="contact-card__content">
        <span className="contact-card__label">{label}</span>
        <span className="contact-card__value">{value}</span>
      </span>
      <span className="contact-card__arrow" aria-hidden="true">→</span>
    </a>
  );
}

export function SiteFooter({ simple = false }) {
  if (simple) {
    return (
      <footer className="site-footer site-footer--simple">
        <div className="container">
          <FooterMeta />
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-heading">
      <div className="container">
        <header className="connect-header">
          <h2 id="contact-heading">Contact</h2>
          <p>Have a role, project, or design conversation in mind? Let’s talk.</p>
        </header>
        <ul className="contact-links" aria-label="Contact links">
          {CONTACT_LINKS.map((link) => (
            <li key={link.label}>
              <ContactCard {...link} />
            </li>
          ))}
        </ul>
        <FooterMeta />
      </div>
    </footer>
  );
}

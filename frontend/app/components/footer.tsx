import Link from "next/link";
import T from "./T";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaLinkedinIn,
} from "react-icons/fa6";

const companyLinks = [
  { href: "/about", key: "about" },
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/blog", key: "blog" },
  { href: "/faq", key: "faq" },
];

const legalLinks = [
  { href: "/privacy-policy", key: "privacy" },
  { href: "/terms-and-conditions", key: "terms" },
];

const socialLinks = [
  {
    label: "Instagram",
    username: "melodigod_Tz",
    href: "https://www.instagram.com/melodigod_Tz/",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    username: "melodigod_Tz",
    href: "https://www.facebook.com/melodigod_Tz",
    Icon: FaFacebookF,
  },
  {
    label: "TikTok",
    username: "melodigod_Tz",
    href: "https://www.tiktok.com/@melodigod_Tz",
    Icon: FaTiktok,
  },
  {
    label: "LinkedIn",
    username: "melodigos",
    href: "https://www.linkedin.com/company/melodigos/",
    Icon: FaLinkedinIn,
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-2xl font-bold">Melodigos</p>
          <p className="mt-3 text-white/70"><T id="footer.tagline" /></p>
        </div>

        <div>
          <h3 className="font-heading font-semibold"><T id="footer.company" /></h3>
          <ul className="mt-3 space-y-2 text-white/70">
            {companyLinks.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className="hover:text-accent">
                  <T id={`footer.${link.key}`} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold"><T id="footer.contact" /></h3>
          <ul className="mt-3 space-y-2 text-white/70">
            <li><T id="footer.email" />: melodigostz@gmail.com</li>
            <li><T id="footer.phone" />: +255 659743238</li>
            <li>
              <Link href="/request-service" className="hover:text-accent">
                <T id="common.requestService" />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold"><T id="footer.followUs" /></h3>
          <ul className="mt-3 space-y-2 text-white/70">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={`${link.label}: ${link.username}`}
                  className="inline-flex items-center gap-2 hover:text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <link.Icon aria-hidden="true" className="h-5 w-5" />
                  <span>{link.username}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>&#169; {new Date().getFullYear()} Melodigos. <T id="footer.rights" /></p>
          <ul className="flex gap-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  <T id={`footer.${link.key}`} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

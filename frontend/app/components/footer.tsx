import Link from "next/link";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

const socialLinks = [
  { href: "#", label: "Facebook" },
  { href: "#", label: "Instagram" },
  { href: "#", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-2xl font-bold">Melodigos</p>
          <p className="mt-3 text-white/70">Your home, taken care of.</p>
        </div>

        <div>
          <h3 className="font-heading font-semibold">Company</h3>
          <ul className="mt-3 space-y-2 text-white/70">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold">Contact</h3>
          <ul className="mt-3 space-y-2 text-white/70">
            <li>Email: info@your-email.com</li>
            <li>Phone: +255 000 000 000</li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                Request a service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold">Follow us</h3>
          <ul className="mt-3 space-y-2 text-white/70">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Melodigos. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
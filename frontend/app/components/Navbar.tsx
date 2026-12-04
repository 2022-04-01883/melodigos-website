"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
  <Image
    src="/images/logo-icon.png"
    alt=""
    width={65}
    height={40}
    priority
    className="h-10 w-auto"
  />
  <span className="font-heading text-2xl font-bold text-primary">
    Melodigos
  </span>
</Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-medium text-primary hover:text-secondary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/request-service"
          className="hidden rounded-lg bg-accent px-5 py-2 font-semibold text-primary md:block"
        >
          Request a service
        </Link>

        {/* Phone menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-2xl text-primary md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Phone menu */}
      {open && (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-medium text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/request-service"
                onClick={() => setOpen(false)}
                className="inline-block rounded-lg bg-accent px-5 py-2 font-semibold text-primary"
              >
                Request a service
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
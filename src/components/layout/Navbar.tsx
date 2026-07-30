"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Home } from "lucide-react";
import SectionAnimation from "../animation/sectionanimation";

const navLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/agents", label: "Agents" },
  {href: "/about", label: "About Us"}
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full z-40 border-b  border-ink-100/50 backdrop-blur ">
      <SectionAnimation initialY={-40} delay={0} >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-ink-800 text-brass-400">
            <Home className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-medium tracking-tight text-ink-900">
            Haven &amp; Co.
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-900 hover:text-ink-600"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            className="rounded-lg bg-ink-800 px-4 py-2 text-sm font-medium text-white hover:bg-ink-900"
          >
            Admin
          </Link>
        </nav>

        <button
          className="md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      </SectionAnimation>

      {isOpen && (
        <nav className="flex flex-col gap-1 border-t border-ink-100 px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-ink-600 hover:bg-ink-50"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            onClick={() => setIsOpen(false)}
            className="rounded-md bg-ink-800 px-3 py-2 text-sm font-medium text-white"
          >
            Admin
          </Link>
        </nav>
      )}
    </header>
  );
}

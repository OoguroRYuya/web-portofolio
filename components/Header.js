"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// The mode lives on <html data-mode>, set before first paint in layout.js.
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.mode === "light" ? "dark" : "light";
  root.dataset.mode = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container site-header__row">
        <Link href="/" className="wordmark">
          Hafizh <span className="wordmark__last">Fenaldi</span>
        </Link>
        <nav aria-label="Main" className="site-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch between light and dark">
            <Sun size={18} aria-hidden="true" className="icon-sun" />
            <Moon size={18} aria-hidden="true" className="icon-moon" />
          </button>
        </nav>
      </div>
    </header>
  );
}

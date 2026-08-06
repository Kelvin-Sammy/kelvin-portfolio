"use client";

import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="mx-auto max-w-7xl mt-4 rounded-2xl border border-white/20 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="text-2xl font-extrabold tracking-tight text-blue-600"
          >
            Kelvin<span className="text-cyan-500">.dev</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-gray-700 dark:text-gray-300 font-medium transition hover:text-blue-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />

            <a
              href="/Kelvin_Musyoka_CV.pdf"
              download
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-white font-semibold transition hover:bg-blue-700"
            >
              <Download size={18} />
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
          >
            {menuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden mt-6 flex flex-col gap-5 border-t border-gray-300 dark:border-slate-700 pt-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition"
              >
                {link.name}
              </a>
            ))}

            <div className="flex items-center justify-between pt-2">
              <ThemeToggle />

              <a
                href="/Kelvin_Musyoka_CV.pdf"
                download
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-white font-semibold transition hover:bg-blue-700"
              >
                <Download size={18} />
                Resume
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
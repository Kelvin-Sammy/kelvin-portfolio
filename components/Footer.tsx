"use client";

import { motion } from "framer-motion";
import {
  ArrowUp,
  Mail,
  MapPin,
  Heart,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-6">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              className="text-2xl font-bold text-cyan-400"
            >
              Kelvin.dev
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Software Engineer, AI Engineer, Data Analyst, and QA Engineer
              passionate about building intelligent, reliable, and impactful
              technology solutions.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              <a
                href="https://github.com/Kelvin-Sammy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-gray-300 transition hover:bg-cyan-500 hover:text-slate-950"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/kelvin-sammy-11556b276/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-gray-300 transition hover:bg-cyan-500 hover:text-slate-950"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="#about"
                  className="transition hover:text-cyan-400"
                >
                  About Me
                </a>
              </li>

              <li>
                <a
                  href="#skills"
                  className="transition hover:text-cyan-400"
                >
                  Skills
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  className="transition hover:text-cyan-400"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#experience"
                  className="transition hover:text-cyan-400"
                >
                  Experience
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold">
              Expertise
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>Software Engineering</li>
              <li>Artificial Intelligence</li>
              <li>Data Analytics</li>
              <li>Machine Learning</li>
              <li>Quality Assurance</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold">
              Contact
            </h3>

            <div className="mt-5 space-y-4 text-sm text-gray-400">

              <a
                href="mailto:s0798662085@gmail.com"
                className="flex items-center gap-3 transition hover:text-cyan-400"
              >
                <Mail size={18} className="shrink-0" />

                <span className="break-all">
                  s0798662085@gmail.com
                </span>
              </a>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0 text-cyan-400" />

                <span>Nairobi, Kenya</span>
              </div>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-gray-500">
            © {currentYear} Kelvin Musyoka. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Built with</span>

            <Heart
              size={16}
              className="fill-cyan-400 text-cyan-400"
            />

            <span>using Next.js</span>
          </div>

        </div>
      </div>

      {/* Back To Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Back to top"
        className="fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-lg transition hover:bg-cyan-400 sm:bottom-8 sm:right-8"
      >
        <ArrowUp size={22} />
      </motion.button>
    </footer>
  );
}
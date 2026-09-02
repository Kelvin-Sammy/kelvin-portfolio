"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactInfo = [
  {
    label: "Email",
    value: "s0798662085@gmail.com",
    href: "mailto:s0798662085@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kelvin-sammy-11556b276",
    href: "https://www.linkedin.com/in/kelvin-sammy-11556b276/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/Kelvin-Sammy",
    href: "https://github.com/Kelvin-Sammy",
    icon: FaGithub,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-16 text-white sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Get in touch
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
            Let&apos;s Work Together
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            I&apos;m always open to opportunities in Software Engineering,
            Artificial Intelligence, Data Analytics, Machine Learning, and
            Quality Assurance. Feel free to reach out.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-2 lg:gap-16">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold sm:text-3xl">
              Contact Information
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              Feel free to contact me through email or connect with me on
              LinkedIn and GitHub.
            </p>

            <div className="mt-8 space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-cyan-500/50 hover:bg-slate-900 sm:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 transition group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">
                        {item.label}
                      </p>

                      <p className="truncate text-xs text-gray-400 sm:text-sm">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <MapPin className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Location
                  </p>

                  <p className="text-xs text-gray-400 sm:text-sm">
                    Nairobi, Kenya
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl sm:p-8"
          >
            <h3 className="text-xl font-bold sm:text-2xl">
              Send Me a Message
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-500 sm:p-4 sm:text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-500 sm:p-4 sm:text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  rows={6}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800 p-3.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-500 sm:p-4 sm:text-base"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-500 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400 sm:w-auto sm:px-8 sm:py-4"
              >
                <Send size={20} />
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
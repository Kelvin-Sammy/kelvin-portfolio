"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold">
            Let's Work Together
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            I'm always open to Software Engineering, AI,
            Data Analytics, Machine Learning, and QA
            opportunities. Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 mt-20">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <h3 className="text-2xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Mail className="text-cyan-400" />
                <span>s0798662085@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-cyan-400 text-xl" />
                <span>linkedin.com/in/kelvin-sammy-11556b276</span>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-cyan-400 text-xl" />
                <span>github.com/Kelvin-Sammy</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-cyan-400" />
                <span>Nairobi, Kenya</span>
              </div>

            </div>

          </motion.div>

          {/* Right Side */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-cyan-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-cyan-500"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-cyan-500"
            />

            <button
              className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl flex items-center gap-3 font-semibold transition"
            >
              <Send size={20} />
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}
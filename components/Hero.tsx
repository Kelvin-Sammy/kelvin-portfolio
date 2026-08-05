"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex flex-col-reverse md:flex-row items-center justify-between">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 text-center md:text-left"
        >
          <p className="text-cyan-400 font-semibold">
            👋 Hello, I'm
          </p>

          <h1 className="mt-4 text-5xl md:text-7xl font-extrabold">
            Kelvin
            <span className="text-cyan-400"> Musyoka</span>
          </h1>

          <h2 className="mt-6 text-2xl text-gray-300">
            Software Engineer
          </h2>

          <h2 className="text-xl text-gray-400">
            AI Engineer • Data Analyst • QA Engineer
          </h2>

          <p className="mt-8 text-gray-400 leading-8 max-w-xl">
            I build intelligent software, AI-powered applications,
            modern web platforms, and data-driven solutions that solve
            real-world problems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
            <button className="bg-cyan-500 hover:bg-cyan-400 px-7 py-3 rounded-xl font-semibold transition">
              Download CV
            </button>

            <button className="border border-cyan-400 hover:bg-cyan-500 px-7 py-3 rounded-xl transition">
              View Projects
            </button>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 flex justify-center mb-12 md:mb-0"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-cyan-500 blur-2xl opacity-30"></div>

            <Image
              src="/profile.webp"
              alt="Kelvin Musyoka"
              width={420}
              height={420}
              priority
              className="relative rounded-3xl border-4 border-cyan-400 shadow-2xl object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
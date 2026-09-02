"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-80px] top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl sm:left-10 sm:h-72 sm:w-72" />

        <div className="absolute bottom-10 right-[-100px] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl sm:bottom-20 sm:right-10 sm:h-96 sm:w-96" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col-reverse items-center justify-center gap-10 px-5 pb-12 pt-28 sm:px-8 md:flex-row md:justify-between md:gap-12 md:px-10 md:pt-24 lg:px-6">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full text-center md:w-1/2 md:text-left"
        >
          <p className="text-sm font-semibold text-cyan-400 sm:text-base">
            👋 Hello, I&apos;m
          </p>

          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl md:mt-4 md:text-6xl lg:text-7xl">
            Kelvin
            <span className="text-cyan-400"> Musyoka</span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-gray-200 sm:text-2xl md:mt-6">
            Software Engineer
          </h2>

          <p className="mt-2 text-base text-gray-400 sm:text-lg">
            AI Engineer • Data Analyst • QA Engineer
          </p>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 md:mx-0 md:mt-8">
            I build intelligent software, AI-powered applications,
            modern web platforms, and data-driven solutions that solve
            real-world problems.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 md:justify-start md:mt-10">
            <a
              href="/Kelvin_Musyoka_CV.pdf"
              download
              className="rounded-xl bg-cyan-500 px-7 py-3 text-center font-semibold transition hover:bg-cyan-400"
            >
              Download CV
            </a>

            <a
              href="#projects"
              className="rounded-xl border border-cyan-400 px-7 py-3 text-center transition hover:bg-cyan-500"
            >
              View Projects
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex w-full justify-center md:w-1/2"
        >
          <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-3 rounded-full bg-cyan-500/30 blur-2xl" />

            <Image
              src="/profile.webp"
              alt="Kelvin Musyoka profile"
              width={420}
              height={420}
              priority
              className="relative h-56 w-56 rounded-3xl border-4 border-cyan-400 object-cover shadow-2xl sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[420px] lg:w-[420px]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
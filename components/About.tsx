"use client";

import { motion } from "framer-motion";
import { Code2, Brain, ShieldCheck } from "lucide-react";

const cards = [
  {
    title: "Software Engineering",
    description:
      "Building responsive, scalable, and user-focused web applications using modern technologies and clean development practices.",
    icon: Code2,
  },
  {
    title: "Artificial Intelligence",
    description:
      "Developing NLP and machine learning solutions using Python, BERT, Transformers, and modern AI technologies.",
    icon: Brain,
  },
  {
    title: "Quality Assurance",
    description:
      "Ensuring reliable software through manual testing, API testing, regression testing, UAT, and effective defect reporting.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-16 transition-colors duration-300 dark:bg-slate-900 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Section Heading */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-500">
              Get to know me
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
              About Me
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-gray-600 dark:text-gray-300 sm:text-lg sm:leading-8">
              Hello! I&apos;m{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Kelvin Musyoka
              </span>
              , a Computer Science graduate passionate about Software
              Engineering, Artificial Intelligence, Data Analytics, Machine
              Learning, and Software Quality Assurance.
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
              I enjoy solving real-world problems through technology,
              continuously learning emerging tools, and building intelligent,
              reliable, and user-focused digital solutions.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-3 md:gap-8">
            {cards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}
                  whileHover={{
                    y: -8,
                  }}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm transition dark:border-slate-700 dark:bg-slate-800/70 sm:p-8"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500 transition group-hover:scale-110 sm:h-14 sm:w-14">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 text-center dark:bg-cyan-500/10 sm:mt-14 sm:p-8"
          >
            <p className="text-base font-medium leading-7 text-slate-700 dark:text-gray-200 sm:text-lg">
              I combine software engineering, artificial intelligence, data
              analytics, and quality assurance to build technology solutions
              that are intelligent, reliable, and impactful.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
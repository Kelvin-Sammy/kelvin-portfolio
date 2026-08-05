"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center">
            About Me
          </h2>

          <p className="mt-8 text-center text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Hello! I'm <strong>Kelvin Musyoka</strong>, a Computer Science
            graduate passionate about Software Engineering, Artificial
            Intelligence, Data Analytics, Machine Learning, and Software
            Quality Assurance.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="rounded-2xl border p-8 shadow-lg">
              <h3 className="text-2xl font-bold">Software</h3>
              <p className="mt-4 text-gray-600">
                Building scalable web applications using modern technologies.
              </p>
            </div>

            <div className="rounded-2xl border p-8 shadow-lg">
              <h3 className="text-2xl font-bold">Artificial Intelligence</h3>
              <p className="mt-4 text-gray-600">
                Developing NLP and machine learning solutions using Python and
                Transformers.
              </p>
            </div>

            <div className="rounded-2xl border p-8 shadow-lg">
              <h3 className="text-2xl font-bold">Quality Assurance</h3>
              <p className="mt-4 text-gray-600">
                Ensuring software quality through testing, API validation, and
                defect tracking.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    title: "Quality Assurance Intern",
    company: "Kiwami Tech Solutions",
    period: "2025",
    type: "Experience",
    icon: Briefcase,
    iconColor: "bg-blue-600",
    responsibilities: [
      "Executed manual testing for enterprise software",
      "Prepared and executed test cases",
      "Performed API testing using Postman",
      "Reported and tracked software defects",
      "Conducted User Acceptance Testing (UAT)",
      "Performed Regression and Functional Testing",
    ],
  },
  {
    title: "Software Development Intern",
    company: "CodeSoft",
    period: "2023",
    type: "Experience",
    icon: Briefcase,
    iconColor: "bg-cyan-600",
    responsibilities: [
      "Developed AI chatbot applications",
      "Built frontend interfaces",
      "Developed backend APIs",
      "Worked with databases and authentication",
    ],
  },
  {
    title: "BSc Computer Science & Mathematics",
    company: "Zetech University",
    period: "Second Class Honours (Upper Division)",
    type: "Education",
    icon: GraduationCap,
    iconColor: "bg-green-600",
    responsibilities: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Software Engineering",
      "Database Systems",
      "Software Quality Assurance",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-100 py-16 transition-colors duration-300 dark:bg-slate-950 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-500">
            My journey
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Experience & Education
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
            My academic background and practical experience in software
            development, artificial intelligence, and quality assurance.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto mt-12 max-w-5xl sm:mt-16">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-green-500 sm:left-6 md:left-1/2 md:-translate-x-1/2" />

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className={`relative mb-10 flex items-start sm:mb-14 md:items-center ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                {/* Timeline Icon */}
                <div
                  className={`absolute left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-slate-100 ${item.iconColor} shadow-lg dark:border-slate-950 sm:left-6 sm:h-12 sm:w-12 md:left-1/2`}
                >
                  <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                </div>

                {/* Experience Card */}
                <motion.article
                  whileHover={{ y: -5 }}
                  className="ml-12 w-[calc(100%-3rem)] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 dark:border-slate-700 dark:bg-slate-900 sm:ml-16 sm:w-[calc(100%-4rem)] sm:p-7 md:ml-0 md:w-[45%] md:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {item.type}
                    </span>

                    <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 sm:text-sm">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-tight text-slate-900 dark:text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-medium text-gray-500 dark:text-gray-400">
                    {item.company}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {item.responsibilities.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-600 dark:text-gray-300 sm:text-base"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500 sm:h-5 sm:w-5" />

                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
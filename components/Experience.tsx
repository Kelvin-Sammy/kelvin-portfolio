"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    title: "Quality Assurance Intern",
    company: "Kiwami Tech Solutions",
    period: "2025",
    icon: <Briefcase className="w-6 h-6 text-white" />,
    color: "bg-blue-600",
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
    icon: <Briefcase className="w-6 h-6 text-white" />,
    color: "bg-cyan-600",
    responsibilities: [
      "Developed AI chatbot applications",
      "Built frontend interfaces",
      "Developed backend APIs",
      "Worked with databases and authentication",
    ],
  },
  {
    title: "Bachelor of Science in Computer Science & Mathematics",
    company: "Zetech University",
    period: "Graduated - Second Class Honours (Upper Division)",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    color: "bg-green-600",
    responsibilities: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Software Engineering",
      "Database Systems",
      "Quality Assurance",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-slate-100 dark:bg-slate-950"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-20"
        >
          Experience & Education
        </motion.h2>

        <div className="relative">

          {/* Timeline */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-blue-500 -translate-x-1/2"></div>

          {experiences.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-16 flex ${
                index % 2 === 0
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              } items-center`}
            >

              {/* Icon */}
              <div
                className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center ${item.color}`}
              >
                {item.icon}
              </div>

              {/* Card */}
              <div className="ml-20 md:ml-0 md:w-5/12 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8">

                <p className="text-blue-600 font-semibold">
                  {item.period}
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 mb-5">
                  {item.company}
                </p>

                <ul className="space-y-2">
                  {item.responsibilities.map((task) => (
                    <li
                      key={task}
                      className="text-gray-600 dark:text-gray-300"
                    >
                      • {task}
                    </li>
                  ))}
                </ul>

              </div>

            </motion.div>

          ))}

        </div>
      </div>
    </section>
  );
}
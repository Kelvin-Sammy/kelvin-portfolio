"use client";

import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Brain,
  BarChart3,
} from "lucide-react";

const certifications = [
  {
    title: "Cisco Networking",
    icon: <Award className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Power Learn Project",
    icon: <BadgeCheck className="w-10 h-10 text-green-600" />,
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: <Brain className="w-10 h-10 text-purple-600" />,
  },
  {
    title: "Data Analytics",
    icon: <BarChart3 className="w-10 h-10 text-cyan-600" />,
  },
];

const stats = [
  {
    number: "10+",
    label: "Projects Completed",
  },
  {
    number: "3+",
    label: "AI Models Built",
  },
  {
    number: "15+",
    label: "Technologies",
  },
  {
    number: "4",
    label: "Certifications",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 bg-white dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          Certifications & Achievements
        </motion.h2>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl shadow-xl p-8 text-center bg-slate-50 dark:bg-slate-800"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {stat.number}
              </h3>

              <p className="mt-3 text-gray-500">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="rounded-2xl shadow-xl p-8 bg-slate-50 dark:bg-slate-800 text-center"
            >
              <div className="flex justify-center mb-5">
                {cert.icon}
              </div>

              <h3 className="font-semibold">
                {cert.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
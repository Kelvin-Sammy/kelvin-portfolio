"use client";

import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Brain,
  BarChart3,
  Trophy,
  Code2,
  Cpu,
  CheckCircle2,
} from "lucide-react";

const certifications = [
  {
    title: "Cisco Networking",
    description:
      "Networking knowledge and technical foundations for modern IT infrastructure.",
    icon: Award,
    color: "text-blue-600",
    bg: "bg-blue-500/10",
  },
  {
    title: "Power Learn Project",
    description:
      "Practical software development and technology training.",
    icon: BadgeCheck,
    color: "text-green-600",
    bg: "bg-green-500/10",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Knowledge and practical experience in intelligent systems and machine learning.",
    icon: Brain,
    color: "text-purple-600",
    bg: "bg-purple-500/10",
  },
  {
    title: "Data Analytics",
    description:
      "Working with data to discover insights and support decision-making.",
    icon: BarChart3,
    color: "text-cyan-600",
    bg: "bg-cyan-500/10",
  },
];

const stats = [
  {
    number: "10+",
    label: "Projects Completed",
    icon: Trophy,
  },
  {
    number: "3+",
    label: "AI Models Built",
    icon: Brain,
  },
  {
    number: "15+",
    label: "Technologies",
    icon: Code2,
  },
  {
    number: "4",
    label: "Certifications",
    icon: CheckCircle2,
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-white py-16 transition-colors duration-300 dark:bg-slate-900 sm:py-20 md:py-24"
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
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-500">
            Growth & Progress
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Certifications & Achievements
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
            A snapshot of my learning journey, technical growth, projects,
            and achievements in technology.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-14 sm:grid-cols-4 sm:gap-5 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center shadow-sm transition dark:border-slate-700 dark:bg-slate-800 sm:p-6"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                <h3 className="mt-4 text-2xl font-bold text-blue-600 sm:text-3xl">
                  {stat.number}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400 sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center sm:mt-20"
        >
          <div className="inline-flex items-center gap-2">
            <Cpu className="h-5 w-5 text-cyan-500" />

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Certifications
            </h3>
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;

            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition duration-300 dark:border-slate-700 dark:bg-slate-800 sm:p-7"
              >
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${cert.bg} ${cert.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {cert.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 text-center dark:bg-cyan-500/10 sm:mt-16 sm:p-8"
        >
          <p className="text-sm leading-7 text-slate-700 dark:text-gray-200 sm:text-base">
            I believe continuous learning and practical experience are essential
            for building innovative technology solutions and growing as a
            technology professional.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
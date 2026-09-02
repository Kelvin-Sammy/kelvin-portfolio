"use client";

import { motion } from "framer-motion";
import { Brain, Search, Users, ShieldCheck } from "lucide-react";

const projects = [
  {
    title: "AI Hate Speech Detection",
    description:
      "An NLP-powered system using BERT and DistilBERT to classify text into Hate Speech, Offensive Language, or Neutral.",
    technologies: ["Python", "PyTorch", "Transformers", "Hugging Face"],
    icon: Brain,
    category: "Artificial Intelligence",
  },
  {
    title: "Lost & Found Management System",
    description:
      "A university platform for reporting, searching, and reclaiming lost items with Firebase integration.",
    technologies: ["Flutter", "Firebase", "Node.js"],
    icon: Search,
    category: "Software Development",
  },
  {
    title: "Choir Attendance System",
    description:
      "A digital attendance platform with authentication, analytics, and attendance tracking.",
    technologies: ["Node.js", "MongoDB", "Firebase"],
    icon: Users,
    category: "Web Application",
  },
  {
    title: "Software QA Projects",
    description:
      "Performed Manual Testing, API Testing, UAT, Regression Testing, and Bug Reporting for enterprise software.",
    technologies: ["Postman", "Jira", "Manual Testing"],
    icon: ShieldCheck,
    category: "Quality Assurance",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-white py-16 transition-colors duration-300 dark:bg-slate-900 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-500">
            My work
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
            A selection of projects demonstrating my experience in artificial
            intelligence, software development, databases, and software
            quality assurance.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group flex flex-col rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm transition duration-300 dark:border-slate-700 dark:bg-slate-800/70 sm:p-8"
              >
                {/* Project Icon and Category */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 transition group-hover:scale-110 group-hover:bg-cyan-500/10 group-hover:text-cyan-500 sm:h-14 sm:w-14">
                    <Icon size={28} />
                  </div>

                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    {project.category}
                  </span>
                </div>

                {/* Project Content */}
                <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center sm:mt-14"
        >
          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
            These projects represent my interest in using technology to solve
            real-world problems through intelligent systems and reliable
            software solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
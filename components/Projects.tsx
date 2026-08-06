"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "AI Hate Speech Detection",
    description:
      "An NLP-powered system using BERT and DistilBERT to classify text into Hate Speech, Offensive Language, or Neutral.",
    technologies: ["Python", "PyTorch", "Transformers", "Hugging Face"],
  },
  {
    title: "Lost & Found Management System",
    description:
      "A university platform for reporting, searching, and reclaiming lost items with Firebase integration.",
    technologies: ["Flutter", "Firebase", "Node.js"],
  },
  {
    title: "Choir Attendance System",
    description:
      "A digital attendance platform with authentication, analytics, and attendance tracking.",
    technologies: ["Node.js", "MongoDB", "Firebase"],
  },
  {
    title: "Software QA Projects",
    description:
      "Performed Manual Testing, API Testing, UAT, Regression Testing, and Bug Reporting for enterprise software.",
    technologies: ["Postman", "Jira", "Manual Testing"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                transition: { duration: 0.2 },
              }}
              className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
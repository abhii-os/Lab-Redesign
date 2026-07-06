import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  FlaskConical,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "AI Assisted Brain Tumor Detection",
    description:
      "Deep learning framework for automated brain tumor segmentation and classification using MRI scans.",
    status: "Ongoing",
    duration: "2024 - Present",
    technologies: ["PyTorch", "MRI", "Computer Vision"],
    image: "/projects/project1.jpg",
  },
  {
    title: "ECG Signal Intelligence",
    description:
      "Machine learning models for arrhythmia detection and early cardiac disease prediction using ECG signals.",
    status: "Completed",
    duration: "2022 - 2024",
    technologies: ["Deep Learning", "ECG", "Healthcare AI"],
    image: "/projects/project2.jpg",
  },
  {
    title: "Smart Wearable Healthcare",
    description:
      "Continuous patient monitoring using wearable devices integrated with cloud-based analytics.",
    status: "Ongoing",
    duration: "2023 - Present",
    technologies: ["IoT", "Wearables", "AI"],
    image: "/projects/project3.jpg",
  },
];

export default function Projects() {
  return (
    <section className="relative bg-white py-24 overflow-hidden">
      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-blue-100 opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-100 opacity-30 blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-700">
            Research Projects
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            Solving Real World
            <span className="text-blue-700"> Healthcare Problems</span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            SBILab focuses on interdisciplinary research combining Artificial
            Intelligence, Biomedical Engineering and Clinical Applications.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-60 w-full object-cover transition duration-700 hover:scale-110"
                />

                <span
                  className={`absolute top-4 left-4 rounded-full px-4 py-1 text-sm font-semibold ${
                    project.status === "Ongoing"
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className="flex items-center gap-2 text-blue-700 font-medium">
                  <Calendar size={18} />
                  {project.duration}
                </div>

                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <button className="mt-8 flex items-center gap-2 font-semibold text-blue-700 hover:gap-3 transition-all">
                  Learn More
                  <ExternalLink size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link
            to="/research"
            className="inline-flex items-center gap-3 rounded-xl bg-blue-700 px-8 py-4 text-white font-semibold shadow-lg hover:bg-blue-800 transition"
          >
            <FlaskConical size={20} />
            Explore All Research
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Activity,
  Microscope,
  HeartPulse,
  Cpu,
  Database,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const researchAreas = [
  {
    title: "Biomedical Signal Processing",
    description:
      "Advanced analysis of ECG, EEG, EMG and physiological signals using AI and machine learning.",
    icon: Activity,
    color: "from-blue-600 to-cyan-500",
  },
  {
    title: "Medical Image Analysis",
    description:
      "Computer vision and deep learning techniques for MRI, CT, X-ray and ultrasound imaging.",
    icon: Microscope,
    color: "from-purple-600 to-pink-500",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Developing intelligent healthcare systems using deep learning, transformers and foundation models.",
    icon: BrainCircuit,
    color: "from-indigo-600 to-blue-500",
  },
  {
    title: "Healthcare Analytics",
    description:
      "Predictive analytics, clinical decision support and personalized healthcare solutions.",
    icon: Database,
    color: "from-green-600 to-emerald-500",
  },
  {
    title: "Wearable Technologies",
    description:
      "Real-time health monitoring using IoT devices and wearable biomedical sensors.",
    icon: HeartPulse,
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Computational Intelligence",
    description:
      "Optimization, bio-inspired algorithms and intelligent computing for biomedical applications.",
    icon: Cpu,
    color: "from-slate-700 to-slate-900",
  },
];

export default function ResearchAreas() {
  return (
    <section className="relative bg-slate-50 py-24 overflow-hidden">
      {/* Background Blur */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-100 opacity-30 blur-3xl"></div>
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-100 opacity-30 blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-700">
            Research Areas
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            Driving Innovation in
            <span className="text-blue-700"> Biomedical AI</span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Our interdisciplinary research combines Artificial Intelligence,
            Biomedical Engineering, Computer Vision and Data Science to develop
            next-generation healthcare technologies.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {researchAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-blue-200 hover:shadow-2xl"
              >
                {/* Icon */}
                <div
                  className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white shadow-lg`}
                >
                  <Icon size={32} />
                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold text-slate-900 transition group-hover:text-blue-700">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

                {/* Learn More */}
                <button className="mt-8 flex items-center gap-2 font-semibold text-blue-700 transition-all group-hover:gap-3">
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.6,
          }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link
            to="/research"
            className="inline-flex items-center gap-3 rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-800"
          >
            Explore All Research
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
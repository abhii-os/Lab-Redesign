import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Microscope,
  BrainCircuit,
  Users,
} from "lucide-react";

export default function Hero() {
  const stats = [
    { value: "120+", label: "Research Papers" },
    { value: "18+", label: "Projects" },
    { value: "35+", label: "Researchers" },
    { value: "12+", label: "Years of Research" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-32 pb-20">
      {/* Background Blobs */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-200/20 blur-3xl" />

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Signal Processing and Biomedical Imaging Lab
            </span>

            <h1 className="mt-6 text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
              AI for
              <span className="text-blue-700"> Healthcare</span>
              <br />
              & Biomedical
              <span className="text-cyan-500"> Research</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              We develop intelligent biomedical systems, medical image analysis,
              machine learning algorithms, and healthcare technologies to solve
              real-world clinical challenges through interdisciplinary research.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800">
                Explore Research
              </button>

              <button className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold transition hover:border-blue-700 hover:text-blue-700">
                Publications
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((item) => (
                <motion.div
                  whileHover={{ y: -5 }}
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h2 className="text-3xl font-bold text-blue-700">
                    {item.value}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center"
          >
            {/* Main Card */}
            <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
              <img
                src="/src/assets/anubha3.jpg"
                alt="Professor Anubha Gupta"
                className="mx-auto h-96 object-contain"
              />

              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-slate-900">
                  Prof. Anubha Gupta
                </h3>

                <p className="mt-2 text-slate-500">
                  Head, Signal & Biomedical Intelligence Lab
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
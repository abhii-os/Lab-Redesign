import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Award,
  Mail,
  ArrowRight,
} from "lucide-react";

export default function FacultyHighlight() {
  return (
    <section className="relative bg-white py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-100 blur-3xl opacity-40"></div>

      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Main Card */}
            <div className="relative rounded-3xl bg-gradient-to-br from-blue-700 to-cyan-600 p-2 shadow-2xl">
              <div className="rounded-[22px] bg-white p-5">
                <img
                  src="/src/assets/anubha2.jpg"
                  alt="Faculty"
                  className="h-[520px] w-[380px] object-coverv object-left"
                />
              </div>
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute top-8 -left-10 rounded-2xl bg-white shadow-xl p-5"
            >
              <Award className="text-blue-700 mb-2" size={32} />
              <h4 className="font-bold text-lg">120+</h4>
              <p className="text-gray-500 text-sm">
                Research Publications
              </p>
            </motion.div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-12 -right-8 rounded-2xl bg-white shadow-xl p-5"
            >
              <GraduationCap
                className="text-cyan-600 mb-2"
                size={32}
              />

              <h4 className="font-bold text-lg">
                PhD Supervisor
              </h4>

              <p className="text-gray-500 text-sm">
                AI & Biomedical Systems
              </p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-blue-700 font-semibold">
              Faculty Spotlight
            </span>

            <h2 className="mt-6 text-5xl font-extrabold leading-tight text-slate-900">
              Meet Our
              <span className="text-blue-700">
                {" "}
                Principal Investigator
              </span>
            </h2>

            <h3 className="mt-6 text-3xl font-bold text-slate-800">
              Prof. Anubha Gupta
            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Professor at IIIT Delhi and Head of the Signal &
              Biomedical Intelligence Laboratory. His research spans
              Artificial Intelligence, Biomedical Signal Processing,
              Medical Imaging, Computer Vision and Deep Learning,
              focusing on translating cutting-edge research into
              impactful healthcare solutions.
            </p>

            {/* Research Interests */}
            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border p-5">
                <BookOpen
                  className="text-blue-700 mb-3"
                  size={30}
                />
                <h4 className="font-bold text-lg">
                  Biomedical AI
                </h4>

                <p className="text-gray-500 mt-2">
                  Medical Imaging, Diagnostics &
                  Clinical Intelligence.
                </p>
              </div>

              <div className="rounded-2xl border p-5">
                <GraduationCap
                  className="text-blue-700 mb-3"
                  size={30}
                />

                <h4 className="font-bold text-lg">
                  Mentorship
                </h4>

                <p className="text-gray-500 mt-2">
                  Guiding PhD, Masters and Undergraduate
                  researchers.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-4 text-white font-semibold hover:bg-blue-800 transition">
                View Profile
                <ArrowRight size={18} />
              </button>

              <button className="flex items-center gap-2 rounded-xl border border-slate-300 px-7 py-4 font-semibold hover:border-blue-700 hover:text-blue-700 transition">
                <Mail size={18} />
                Contact
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
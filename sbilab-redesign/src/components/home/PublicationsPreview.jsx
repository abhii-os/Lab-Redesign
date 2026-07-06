import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  BookOpen,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

const publications = [
  {
    title:
      "Deep Learning Framework for Brain Tumor Classification using MRI",
    journal: "IEEE Transactions on Medical Imaging",
    year: "2025",
    authors: "C. Arora, A. Sharma, S. Gupta",
    category: "Medical Imaging",
    link: "#",
  },
  {
    title:
      "ECG-Based Cardiac Disease Prediction using Transformer Networks",
    journal: "Nature Biomedical Engineering",
    year: "2025",
    authors: "SBILab Research Group",
    category: "Biomedical AI",
    link: "#",
  },
  {
    title:
      "Wearable Healthcare Systems for Continuous Patient Monitoring",
    journal: "IEEE Journal of Biomedical and Health Informatics",
    year: "2024",
    authors: "SBILab Team",
    category: "Healthcare IoT",
    link: "#",
  },
];

export default function PublicationsPreview() {
  return (
    <section className="relative bg-slate-50 py-24 overflow-hidden">

      {/* Background */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-100 blur-3xl opacity-30"></div>
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-100 blur-3xl opacity-30"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <span className="inline-block rounded-full bg-blue-100 px-5 py-2 text-blue-700 font-semibold">
            Publications
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            Latest Research
            <span className="text-blue-700">
              {" "}Publications
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Discover our latest contributions in Artificial Intelligence,
            Biomedical Signal Processing, Medical Imaging and Healthcare
            Technologies.
          </p>

        </motion.div>

        {/* Publications */}

        <div className="mt-16 space-y-6">

          {publications.map((paper, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: .5,
                delay: index * .15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -4,
              }}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl"
            >

              <div className="flex flex-col lg:flex-row justify-between gap-8">

                {/* Left */}

                <div className="flex gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">

                    <BookOpen
                      className="text-blue-700"
                      size={28}
                    />

                  </div>

                  <div>

                    <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                      {paper.category}
                    </span>

                    <h3 className="mt-4 text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition">

                      {paper.title}

                    </h3>

                    <p className="mt-4 text-slate-600 leading-7">

                      {paper.authors}

                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-slate-500">

                      <div className="flex items-center gap-2">

                        <FileText size={16} />

                        {paper.journal}

                      </div>

                      <div className="flex items-center gap-2">

                        <Calendar size={16} />

                        {paper.year}

                      </div>

                    </div>

                  </div>

                </div>

                {/* Button */}

                <div className="flex items-center">

                  <a
                    href={paper.link}
                    className="flex items-center gap-2 rounded-xl border border-blue-200 px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-700 hover:text-white"
                  >

                    View Paper

                    <ExternalLink size={18} />

                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: .3,
            duration: .6,
          }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >

          <Link
            to="/publications"
            className="inline-flex items-center gap-3 rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-blue-800"
          >

            View All Publications

            <ArrowRight size={20} />

          </Link>

        </motion.div>

      </div>

    </section>
  );
}
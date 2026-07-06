import { motion } from "framer-motion";
import { ArrowRight, ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";

const galleryImages = [
  "/gallery/gallery1.jpg",
  "/gallery/gallery2.jpg",
  "/gallery/gallery3.jpg",
  "/gallery/gallery4.jpg",
  "/gallery/gallery5.jpg",
  "/gallery/gallery6.jpg",
];

export default function GalleryPreview() {
  return (
    <section className="relative bg-slate-50 py-24 overflow-hidden">
      {/* Background Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-30"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block rounded-full bg-blue-100 px-5 py-2 text-blue-700 font-semibold">
            Gallery
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            Life at <span className="text-blue-700">SBILab</span>
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-8">
            Explore moments from research meetings, conferences,
            workshops, collaborations and student achievements.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
              }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden rounded-3xl shadow-lg ${
                index === 1 || index === 4 ? "md:row-span-2" : ""
              }`}
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100 flex items-end p-6">
                <div>
                  <ImageIcon className="text-white mb-3" size={30} />

                  <h3 className="text-white font-bold text-xl">
                    Research Activity
                  </h3>

                  <p className="text-gray-200 text-sm mt-2">
                    Workshops • Conferences • Team Events
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          viewport={{ once: true }}
          className="flex justify-center mt-14"
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-3 rounded-xl bg-blue-700 px-8 py-4 text-white font-semibold shadow-lg hover:bg-blue-800 transition"
          >
            View Complete Gallery
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
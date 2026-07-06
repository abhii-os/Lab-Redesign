import { useEffect } from "react";
import { researchAreas } from "../data/research";

import {
  Microscope,
  HeartPulse,
  Dna,
  Eye,
  Brain,
  MessageCircle,
  Activity,
  Radio,
  Zap,
} from "lucide-react";

const icons = {
  Microscope,
  HeartPulse,
  Dna,
  Eye,
  Brain,
  MessageCircle,
  Activity,
  Radio,
  Zap,
};

export default function Research() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Research
          </span>

          <h1 className="mt-5 text-5xl font-bold text-slate-900">
            Research Areas
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            SBILab conducts interdisciplinary research in Artificial Intelligence,
            Biomedical Signal Processing, Medical Imaging, Computer Vision,
            Healthcare Analytics and Communication Engineering.
          </p>
        </div>

        {/* Research Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {researchAreas.map((area) => {
            const Icon = icons[area.icon];

            return (
              <div
                key={area.id}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  {Icon && (
                    <Icon className="text-blue-700" size={30} />
                  )}
                </div>

                <h2 className="mt-6 text-2xl font-semibold text-slate-900 group-hover:text-blue-700">
                  {area.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  {area.shortDescription}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="mt-8 font-semibold text-blue-700 transition hover:text-blue-900">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
import { useSiteData } from "../../context/SiteDataContext";

export default function AboutLab(){
  const { siteData } = useSiteData();
  const about = siteData?.about || {
    description: "Signal and Biomedical Intelligence Lab at IIIT Delhi works towards developing intelligent healthcare systems using AI, biomedical signals and computational techniques.",
    values: ["Patient-centered research", "AI for real clinical benefit", "Collaborative interdisciplinary teams"],
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-8 text-center">
        <h2 className="text-5xl font-bold text-slate-900">About SBILab</h2>
        <p className="mt-8 text-xl text-slate-600 leading-relaxed">
          {about.description}
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {about.values.map((value, index) => (
            <div key={index} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
              <p className="text-base font-semibold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

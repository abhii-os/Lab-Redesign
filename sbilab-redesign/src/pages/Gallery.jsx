import { useSiteData } from "../context/SiteDataContext";
import Navbar from "../components/Navbar";

export default function Gallery() {
  const { siteData } = useSiteData();
  const gallery = siteData?.gallery || [];

  return (
    <>
      <Navbar />
      <main className="pt-32 bg-slate-50 min-h-screen">
        <section className="max-w-7xl mx-auto px-8 py-20">
          <div className="rounded-4xl bg-white border border-slate-200 shadow-lg p-10">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Gallery
            </span>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900">
              SBILab in action
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-600 leading-relaxed">
              Discover the lab's collaborative research, imaging work, and signal processing projects.
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <article key={item.id} className="group overflow-hidden rounded-4xl border border-slate-200 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="h-56 bg-slate-200 flex items-center justify-center text-4xl text-slate-500">
                    📸
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                    <p className="mt-3 text-slate-600 leading-relaxed">{item.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

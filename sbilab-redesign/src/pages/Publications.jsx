import { useState } from "react";
import Navbar from "../components/Navbar";
import { useSiteData } from "../context/SiteDataContext";

export default function Publications() {
  const { siteData } = useSiteData();
  const publications = siteData?.publications || [];
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("All");

  const filtered = publications.filter((publication) => {
    const matchSearch = publication.title.toLowerCase().includes(search.toLowerCase());
    const matchYear = year === "All" || publication.year.toString() === year;
    return matchSearch && matchYear;
  });

  return (
    <>
      <Navbar />
      <main className="pt-32 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <header className="mb-12">
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Publications
            </p>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900">
              Recent work from SBILab
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-600 leading-relaxed">
              Browse our latest journal and conference publications in biomedical signal analysis, medical imaging, and clinical AI.
            </p>
          </header>

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <input
              placeholder="Search publications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base"
            />
            <select value={year} onChange={(e) => setYear(e.target.value)} className="input-base max-w-48">
              <option>All</option>
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {filtered.map((publication, index) => (
              <article key={index} className="card-base p-8 hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
                    {publication.type}
                  </span>
                  <span className="text-sm text-slate-500">{publication.year}</span>
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-slate-900">{publication.title}</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">{publication.authors}</p>
                <p className="mt-3 text-blue-700 font-medium">{publication.venue}</p>
                <button className="mt-6 inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900">
                  View Paper <span aria-hidden="true">?</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="pt-32 bg-slate-50 min-h-screen">
        <section className="max-w-4xl mx-auto px-8 py-20">
          <div className="rounded-4xl bg-white border border-slate-200 shadow-lg p-10">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Contact
            </span>
            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900">Get in touch</h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-600 leading-relaxed">
              Reach out to SBILab at IIIT Delhi for research collaboration, publications, or academic partnerships.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">Lab office</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  IIIT Delhi<br />Okhla Industrial Estate<br />New Delhi, India
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Email: <a href="mailto:sbilab@iiitd.ac.in" className="text-blue-700">sbilab@iiitd.ac.in</a><br />
                  Phone: +91 11 2690 1234
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

const stats = [
  {
    number: "100+",
    label: "Publications",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    number: "20+",
    label: "Research Projects",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
  },
  {
    number: "50+",
    label: "Students Mentored",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    number: "10+",
    label: "Awards & Honors",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-4 0H8m12 3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Stats() {
  return (
    <section className="relative z-30 w-full bg-[#f8fafc] pb-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Floating Metrics Banner Box Wrapper */}
        <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-[0_4px_30px_rgba(15,23,42,0.03)] p-8 md:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 items-center justify-center">
          
          {stats.map((s, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-5 px-4 h-full
                /* Add vertical dividers between sections on large displays */
                ${index !== 0 ? "lg:border-l lg:border-slate-100" : ""}
                /* Add horizontal separation on small mobile blocks */
                ${index !== 0 ? "border-t border-slate-50 pt-6 sm:border-t-0 sm:pt-0" : ""}`}
            >
              
              {/* Rounded Minimalist Icon Badge Wrapper */}
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                {s.icon}
              </div>

              {/* Text Layout Stack */}
              <div className="flex flex-col">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
                  {s.number}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-slate-500 tracking-wide">
                  {s.label}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
const services = [
  {
    blue: false,
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Mortgage\nFinancing",
  },
  {
    blue: true,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Construction\nLoans",
  },
  {
    blue: true,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Investment\nProperty Loans",
  },
  {
    blue: true,
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: "Multi-Unit\nPurchases",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20" style={{ background: "#0A1628" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-black text-white max-w-sm leading-tight">
            Mortgage &amp; Construction<br />Financing Services
          </h2>
          <span className="text-[11px] font-bold tracking-[0.18em] text-blue-400 uppercase">
            OUR SERVICES
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-4 cursor-pointer hover:scale-[1.02] transition-transform"
              style={{ background: s.blue ? "#1D6DDE" : "#FFFFFF" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: s.blue ? "rgba(255,255,255,0.18)" : "#EBF5FF" }}
              >
                {s.icon}
              </div>
              <p className={`font-black text-base leading-snug whitespace-pre-line ${s.blue ? "text-white" : "text-gray-900"}`}>
                {s.title}
              </p>
            </div>
          ))}
        </div>

        {/* Arrow nav */}
        <div className="flex justify-end mt-6 gap-2">
          <button className="w-9 h-9 rounded-full border border-white/20 text-white/50 hover:border-white hover:text-white transition-colors flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
          </button>
          <button className="w-9 h-9 rounded-full border border-white/20 text-white/50 hover:border-white hover:text-white transition-colors flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

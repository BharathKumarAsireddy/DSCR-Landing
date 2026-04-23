const features = [
  {
    color: "#2563EB",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    text: "Lowest Rates In The Industry",
  },
  {
    color: "#0891B2",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: "20 Years Of Market Experience",
  },
  {
    color: "#16A34A",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
      </svg>
    ),
    text: "$100 Million+ In Loan Fundings",
  },
  {
    color: "#D97706",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    text: "Expertise In Conventional, FHA, VA, And Investment Loans",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-20" style={{ background: "#EBF5FF" }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Top row — title + button spanning full width */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-12">
          <h2 className="text-[clamp(1.6rem,3.5vw,2.4rem)] font-black text-gray-900 leading-tight max-w-sm">
            Why Choose The Kaye Network?
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-5 py-3 rounded-full transition-colors tracking-wider whitespace-nowrap self-start"
          >
            GET YOUR PERSONALIZED RATE QUOTE
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </span>
          </a>
        </div>

        {/* Bottom grid — image left, features right */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left – image */}
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
            <img
              src="/benefits-img.jpg"
              alt="Consultation"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right – feature list with dividers */}
          <ul className="flex flex-col">
            {features.map((f, i) => (
              <li
                key={i}
                className={`flex items-center gap-4 py-5 ${i < features.length - 1 ? "border-b border-blue-200" : ""}`}
              >
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: f.color }}
                >
                  {f.icon}
                </span>
                <span className="text-gray-800 font-semibold text-[15px]">{f.text}</span>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    name: "Sofia Papadopoulos",
    role: "Satisfied Investor",
    color: "#7C3AED",
    text: "The Kaye Network's expertise and unbeatable rates made our first investment property purchase a breeze! Highly recommend to anyone looking for DSCR financing.",
  },
  {
    name: "Angela Hines",
    role: "Satisfied Homeowner",
    color: "#0891B2",
    text: "Outstanding service from start to finish. The team walked us through every step of the DSCR loan process and got us a fantastic rate.",
  },
  {
    name: "Louis Pasquale",
    role: "Real Estate Investor",
    color: "#DC2626",
    text: "The Kaye Network helped me close on three rental properties this year. Their knowledge of DSCR loans is unmatched in Florida.",
  },
  {
    name: "Fabio Ottonieri",
    role: "Portfolio Investor",
    color: "#059669",
    text: "No tax returns, no hassle. The Kaye Network qualified me based on rental income and closed in under 30 days. Incredible experience.",
  },
  {
    name: "Maria Gonzalez",
    role: "Satisfied Investor",
    color: "#D97706",
    text: "I was skeptical at first but the team made the entire DSCR process simple and transparent. Best rates I found in all of Florida!",
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-black text-gray-900 text-center mb-16">
          What Our Clients<br />Say
        </h2>

        {/* Staggered scrollable row — odd cards drop down */}
        <div className="flex gap-5 overflow-x-auto pb-10 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 items-start">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-64 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm snap-start"
              style={{ marginTop: i % 2 === 0 ? "0px" : "56px" }}
            >
              <Stars />
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ background: r.color }}
                >
                  {r.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{r.name}</p>
                  <p className="text-gray-400 text-xs">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-full transition-colors"
          >
            START YOUR APPLICATION
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ServingFlorida() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/florida-house.jpg')" }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-[clamp(2.2rem,6vw,5rem)] font-black text-white leading-tight mb-6">
          Serving Homeowners<br />
          <span className="text-white font-black">Across Florida</span>
        </h2>
        <p className="text-white/60 text-base max-w-sm mx-auto mb-10">
          From Sarasota to Orlando, Tampa to Miami — we&apos;re here to make
          your homeownership dreams a reality.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white hover:text-gray-900 font-bold text-sm px-7 py-3.5 rounded-full transition-colors"
        >
          EXPLORE OUR SERVICES
          <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}

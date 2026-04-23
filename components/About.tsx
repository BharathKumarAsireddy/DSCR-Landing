export default function About() {
  return (
    <section id="about" className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top label */}
        <div className="flex justify-end mb-10">
          <span className="text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase">
            About The Kaye Network
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-16 items-center">

          {/* Left – copy */}
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-black leading-[1.12] mb-10">
              <span className="text-gray-900">Our Journey In The<br />DSCR Loan Industry </span>
              <span className="text-gray-300 font-black">
                Began With A Simple Yet Powerful Goal:
              </span>
            </h2>

            <p className="text-gray-500 text-[15px] leading-relaxed mb-10 max-w-md">
              To help real estate investors build wealth through the power of
              investment property financing. That vision has expanded to serve
              countless investors across Florida — from first-time rental property
              buyers to seasoned portfolio owners.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gray-900 hover:bg-gray-700 text-white font-bold text-sm px-7 py-3.5 rounded-full transition-colors group"
            >
              LEARN MORE ABOUT US
              <span className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </span>
            </a>
          </div>

          {/* Right – advisor photo with decorative ring */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Decorative background blob */}
            <div
              className="absolute -top-8 -right-8 w-72 h-72 rounded-full opacity-25 blur-2xl"
              style={{ background: "#BFDBFE" }}
            />
            {/* Image */}
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ width: 360, height: 460 }}
            >
              <img
                src="/advisor.jpg"
                alt="The Kaye Network Advisor"
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-blue-600 text-white rounded-2xl px-5 py-3 shadow-lg">
              <p className="text-2xl font-black leading-none">20+</p>
              <p className="text-[11px] font-semibold text-blue-100 mt-0.5">Years Experience</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

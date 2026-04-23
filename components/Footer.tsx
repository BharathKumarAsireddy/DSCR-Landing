const cols = {
  Resources: ["Blog & Guide", "Articles", "Site Map", "Product"],
  Company: ["About Us", "Careers", "Contact Us", "Privacy Policy"],
  "Social Media": ["Youtube", "Twitter", "Instagram"],
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-950">
      {/* ── Giant brand banner ── */}
      <div className="border-b border-white/5 py-10 px-6">
        <p
          className="text-center text-[clamp(3rem,12vw,8rem)] font-black tracking-tight leading-none select-none"
          style={{
            background: "linear-gradient(90deg, #1a2540 0%, #2a3d6e 50%, #1a2540 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          The Kaye Network
        </p>
      </div>

      {/* ── Main footer ── */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand column */}
        <div>
          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-xl font-black text-white">The Kaye</span>
            <span className="text-xl font-black text-blue-500">Network</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Try our services for free and find out which plan is best for you.
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(cols).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="text-gray-300 font-bold text-sm mb-5">{heading}</h4>
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/5 py-5">
        <p className="text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} The Kaye Network. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

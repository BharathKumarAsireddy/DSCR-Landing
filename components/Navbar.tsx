"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#" className="flex items-baseline gap-1">
          <span className="text-[20px] font-black text-gray-900 tracking-tight">The Kaye</span>
          <span className="text-[20px] font-black text-blue-600 tracking-tight">Network</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 text-[13px] font-semibold text-gray-700 tracking-wide">
          {[
            { label: "HOME", href: "#" },
            { label: "ABOUT", href: "#about" },
            { label: "SERVICES", href: "#services" },
            { label: "TESTIMONIALS", href: "#testimonials" },
            { label: "CONTACT", href: "#contact" },
          ].map((l) => (
            <li key={l.label}>
              <a href={l.href} className="hover:text-blue-600 transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            aria-label="Call us"
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
          >
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-bold px-6 py-[10px] rounded-full transition-colors tracking-wide"
          >
            GET STARTED
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-5 flex flex-col gap-4 text-sm font-semibold text-gray-700">
          {[
            { label: "HOME", href: "#" },
            { label: "ABOUT", href: "#about" },
            { label: "SERVICES", href: "#services" },
            { label: "TESTIMONIALS", href: "#testimonials" },
            { label: "CONTACT", href: "#contact" },
          ].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="bg-blue-600 text-white text-center py-3 rounded-full font-bold"
          >
            GET STARTED
          </a>
        </div>
      )}
    </nav>
  );
}

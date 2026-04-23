"use client";
import { useState } from "react";

const creditScoreOptions = [
  { value: "600-649", label: "600 – 649" },
  { value: "650-699", label: "650 – 699" },
  { value: "700-749", label: "700 – 749" },
  { value: "750-800", label: "750 – 800+" },
];

type FormFields = { name: string; email: string; phone: string; creditScore: string };
type Errors = Partial<Record<keyof FormFields, string>>;

function validate(form: FormFields): Errors {
  const errs: Errors = {};
  if (!form.name.trim()) errs.name = "Full name is required.";
  if (!form.email.trim()) errs.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email.";
  if (!form.phone.trim()) errs.phone = "Phone number is required.";
  if (!form.creditScore) errs.creditScore = "Please select a credit score range.";
  return errs;
}

export default function Hero() {
  const [form, setForm] = useState<FormFields>({ name: "", email: "", phone: "", creditScore: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    if (attempted) setErrors(validate(updated));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAttempted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  }

  const fieldClass = (field: keyof FormFields) =>
    `w-full bg-white/8 border rounded-lg px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition ${
      errors[field] ? "border-red-400 bg-red-500/5" : "border-white/20"
    }`;

  return (
    <section className="flex min-h-screen overflow-hidden">

      {/* ── LEFT — background image + description text on top ── */}
      <div className="relative flex-1 flex flex-col justify-end overflow-hidden">
        {/* The hero image as a true background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/hero-bg.jpg')",
            backgroundColor: "#071428",
          }}
        />
        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/80" />

        {/* Text content — sits on top of the image */}
        <div className="relative z-10 px-10 pb-14 pt-32">

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-300 text-xs font-semibold uppercase tracking-widest">DSCR Mortgage Specialists</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-[1.12] tracking-tight mb-4">
            Your Trusted<br />
            <span className="text-blue-400">Mortgage Advisor</span><br />
            In Florida
          </h1>

          {/* Subtext */}
          <p className="text-white/65 text-sm leading-relaxed max-w-md mb-8">
            No tax returns. No W-2s. Qualify based on your rental income and get
            competitive rates from Florida&apos;s trusted DSCR lender.
          </p>

          {/* Stars */}
          <div className="flex items-center gap-2 mb-10">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-white/70 text-sm font-medium">5 Stars on Google</span>
          </div>

          {/* Stats row */}
          <div className="flex gap-10 border-t border-white/15 pt-8">
            <div>
              <p className="text-white font-bold text-xl">20+ Years</p>
              <p className="text-white/50 text-xs mt-0.5">of Expertise</p>
            </div>
            <div>
              <p className="text-white font-bold text-xl">Unbeatable</p>
              <p className="text-white/50 text-xs mt-0.5">Rates Available</p>
            </div>
            <div>
              <p className="text-white font-bold text-xl">All Florida</p>
              <p className="text-white/50 text-xs mt-0.5">Statewide Coverage</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT — form only, deep navy matching Services section ── */}
      <div className="w-full lg:w-[420px] flex-shrink-0 flex flex-col justify-center px-10 py-16" style={{ background: "#0A1628" }}>

        <h3 className="text-2xl font-bold text-white mb-1">Get Pre-Qualified</h3>
        <p className="text-white/50 text-sm mb-7">All fields are required. A specialist will reach out shortly.</p>

        {submitted ? (
          <div className="flex flex-col items-center py-10 text-center">
            <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center mb-3">
              <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-white font-bold text-lg">Thank you, {form.name.split(" ")[0]}!</p>
            <p className="text-white/55 text-sm mt-1">We&apos;ll be in touch shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5" htmlFor="name">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                id="name" name="name" type="text"
                placeholder="John Smith"
                value={form.name}
                onChange={handleChange}
                className={`w-full rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.name ? "border border-red-400 bg-red-500/10" : "border border-white/15 bg-white/8"}`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5" htmlFor="email">
                Email Address <span className="text-red-400">*</span>
              </label>
              <input
                id="email" name="email" type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                className={`w-full rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.email ? "border border-red-400 bg-red-500/10" : "border border-white/15 bg-white/8"}`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5" htmlFor="phone">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <input
                id="phone" name="phone" type="tel"
                placeholder="(555) 000-0000"
                value={form.phone}
                onChange={handleChange}
                className={`w-full rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${errors.phone ? "border border-red-400 bg-red-500/10" : "border border-white/15 bg-white/8"}`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5" htmlFor="creditScore">
                Credit Score Range <span className="text-red-400">*</span>
              </label>
              <select
                id="creditScore" name="creditScore"
                value={form.creditScore}
                onChange={handleChange}
                className={`w-full rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none ${errors.creditScore ? "border border-red-400 bg-red-500/10" : "border border-white/15 bg-white/8"}`}
              >
                <option value="" disabled className="text-gray-800 bg-white">Select a range</option>
                {creditScoreOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="text-gray-800 bg-white">{opt.label}</option>
                ))}
              </select>
              {errors.creditScore && <p className="text-red-400 text-xs mt-1">{errors.creditScore}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg transition-colors text-sm mt-1"
            >
              Submit Application
            </button>

          </form>
        )}
      </div>

    </section>
  );
}

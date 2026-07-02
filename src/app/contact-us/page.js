"use client";

import { useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "₹8,000",
      priceLabel: "/ month",
      color: "from-blue-500 to-cyan-500",
      glow: "rgba(59,130,246,0.3)",
      badge: null,
      features: [
        "2 SEO-Optimised Blogs",
        "300 High-Quality Backlinks",
        "15,000 Words of Content",
        "Google Business Profile (GBP) Setup",
        "Monthly Performance Report",
        "Basic Keyword Research",
        "On-Page Optimisation",
      ],
      ideal: "Ideal for startups & small businesses",
    },
    {
      id: "growth",
      name: "Growth",
      price: "₹15,000",
      priceLabel: "/ month",
      color: "from-purple-500 to-pink-500",
      glow: "rgba(168,85,247,0.35)",
      badge: "Most Popular",
      features: [
        "4 SEO-Optimised Blogs",
        "400 Premium Backlinks",
        "20+ Target Keywords",
        "Google Business Profile (GBP) Optimisation",
        "Competitor Analysis",
        "Technical SEO Audit",
        "Bi-Weekly Progress Reports",
        "Local Citation Building",
      ],
      ideal: "Perfect for growing businesses",
    },
    {
      id: "pro",
      name: "Pro",
      price: "₹20,000",
      priceLabel: "/ month",
      color: "from-emerald-500 to-teal-500",
      glow: "rgba(16,185,129,0.3)",
      badge: null,
      features: [
        "8 SEO-Optimised Blogs",
        "500 Authority Backlinks",
        "30+ Target Keywords",
        "Google Business Profile (GBP) Management",
        "Advanced Technical SEO",
        "Schema Markup Implementation",
        "Weekly Reporting & Calls",
        "Social Media Signals",
        "Content Strategy Planning",
      ],
      ideal: "For established businesses scaling fast",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "₹30,000",
      priceLabel: "/ month",
      color: "from-orange-500 to-red-500",
      glow: "rgba(249,115,22,0.3)",
      badge: "Best Value",
      features: [
        "10 SEO-Optimised Blogs",
        "700 Premium Backlinks",
        "40+ Target Keywords",
        "Google Business Profile (GBP) Full Management",
        "Complete Technical SEO",
        "Advanced Schema & Structured Data",
        "Dedicated Account Manager",
        "Weekly Strategy Calls",
        "Press Release Distribution",
        "Competitor Tracking Dashboard",
        "Priority Support",
      ],
      ideal: "For large businesses & enterprises",
    },
  ];

  const contactInfo = [
    {
      icon: "📞",
      label: "Phone",
      value: "9470352144",
      href: "tel:9470352144",
    },
    {
      icon: "📧",
      label: "Email",
      value: "info@saninnovation.in",
      href: "mailto:info@saninnovation.in",
    },
    {
      icon: "📧",
      label: "Support",
      value: "support@saninnovation.in",
      href: "mailto:support@saninnovation.in",
    },
    {
      icon: "📍",
      label: "Location",
      value: "Ranchi, Jharkhand, India",
      href: "#",
    },
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl py-16">
        {/* ── HERO ── */}
        <section className="relative overflow-hidden rounded-4xl border border-white/10 bg-slate-950/80 px-6 py-10 md:px-10 md:py-12 shadow-[0_40px_120px_rgba(0,0,0,0.24)] mb-16">
          <div className="contact-hero-glow" />
          <div className="contact-hero-glow2" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] items-center">
            <div>
              <span className="contact-badge">Get In Touch</span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mt-6 mb-4">
                Let&apos;s grow your business with smarter digital marketing.
              </h1>
              <p className="max-w-3xl text-base md:text-lg text-slate-300 leading-relaxed">
                Choose a compact plan, schedule a quick call, or tell us what you need and we&apos;ll build a custom package around your growth goals.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Fast response within 24 hours",
                "Ranchi-first campaign design",
                "Clear pricing and deliverables",
                "Dedicated account coordination",
              ].map((item) => (
                <div key={item} className="glass-soft rounded-3xl border border-white/10 p-5 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING PLANS ── */}
      <section className="w-full py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
              Contact & pricing
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Select a compact growth plan or request a custom campaign.
            </h2>
            <p className="mx-auto max-w-3xl text-sm md:text-base text-slate-400">
              Designed for businesses in Ranchi and nearby markets, these packages focus on lead generation, local SEO, and measurable ROI.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <article
                key={plan.id}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-sky-400/30"
              >
                {plan.badge && (
                  <div
                    className={`absolute right-4 top-4 rounded-full bg-linear-to-r ${plan.color} px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-slate-950/40`}
                  >
                    {plan.badge}
                  </div>
                )}
                <div className="relative z-10">
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${plan.color} text-2xl`}
                  >
                    {plan.id === "starter" && "🚀"}
                    {plan.id === "growth" && "📈"}
                    {plan.id === "pro" && "⚡"}
                    {plan.id === "enterprise" && "🏆"}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{plan.ideal}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <span
                      className={`text-3xl font-extrabold bg-clip-text text-transparent bg-linear-to-r ${plan.color}`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-slate-500">{plan.priceLabel}</span>
                  </div>
                  <div className="my-6 h-px bg-white/10" />
                  <ul className="space-y-3">
                    {plan.features.slice(0, 5).map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact-form"
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-full bg-linear-to-r ${plan.color} px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95`}
                  >
                    Choose {plan.name}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            * Prices exclude GST. Custom enterprise packages are available on request.
          </p>
        </div>
      </section>

      <section id="contact-form" className="w-full py-16">
        <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-xl">
              <h2 className="text-2xl font-semibold text-white">Contact details</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Reach us directly or submit the form and our local marketing team will follow up quickly.
              </p>
              <div className="mt-8 space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:border-sky-400/30 hover:bg-sky-500/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-lg text-sky-300">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        {info.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-xl">
              <h3 className="text-xl font-semibold text-white">Why partner with us?</h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  "5+ years of digital marketing success in Jharkhand",
                  "Google & Meta certified advertising partners",
                  "Transparent reporting and no hidden fees",
                  "Dedicated campaign coordination for every client",
                  "Performance-focused delivery with clear ROI",
                  "Priority support for higher-tier packages",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-xl">
            <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.2),transparent_60%)] opacity-80" />
            <div className="absolute right-0 top-24 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.18),transparent_60%)] opacity-70" />
            <div className="relative z-10">
              {submitted ? (
                <div className="flex min-h-90 flex-col items-center justify-center rounded-3xl bg-slate-950/90 p-10 text-center">
                  <div className="mb-6 text-6xl">✅</div>
                  <h3 className="text-3xl font-semibold text-white">
                    Message sent
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Thanks for reaching out. We’ll contact you within 24 hours to discuss the best marketing plan for your business.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="text-sm uppercase tracking-wider text-sky-400">
                      Send a message
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      Start a new campaign
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Full name *</span>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Phone number *</span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-300">Email address *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10"
                    />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Service needed</span>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10"
                      >
                        <option value="">Select a service</option>
                        <option>SEO Services</option>
                        <option>Google Ads / PPC</option>
                        <option>Social Media Marketing</option>
                        <option>Website Development</option>
                        <option>UGC Video Services</option>
                        <option>Content Marketing</option>
                        <option>Custom Package</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-sm font-medium text-slate-300">Monthly budget</span>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10"
                      >
                        <option value="">Select budget</option>
                        <option>₹8,000 – Starter</option>
                        <option>₹15,000 – Growth</option>
                        <option>₹20,000 – Pro</option>
                        <option>₹30,000 – Enterprise</option>
                        <option>Custom Budget</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-300">Tell us about your project</span>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Describe your goals, current challenges, and ideal outcome..."
                      value={formData.message}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="inline-flex items-center gap-3">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
                        Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
        </div>

      <style jsx>{`
        .contact-hero-glow {
          position: absolute;
          top: -120px;
          left: 20%;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .contact-hero-glow2 {
          position: absolute;
          bottom: -80px;
          right: 0;
          width: 380px;
          height: 380px;
          background: radial-gradient(circle, rgba(168, 85, 247, 0.16) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .contact-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: linear-gradient(135deg, #38bdf8, #818cf8);
          color: white;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          padding: 0.65rem 1.25rem;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
}

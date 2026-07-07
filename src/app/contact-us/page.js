"use client";

import { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight,
  FaSearch,
  FaBullseye,
  FaVideo,
  FaFacebook,
  FaGlobe,
  FaFilm,
  FaRocket,
  FaTrophy,
  FaStar,
} from "react-icons/fa";
import Link from "next/link";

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
      icon: FaSearch,
      badge: null,
      features: [
        "2 SEO-Optimised Blogs",
        "300 High-Quality Backlinks",
        "15,000 Words of Content",
        "Google Business Profile Setup",
        "Monthly Performance Report",
      ],
      ideal: "Ideal for startups & small businesses",
    },
    {
      id: "growth",
      name: "Growth",
      price: "₹15,000",
      icon: FaRocket,
      badge: "Most Popular",
      features: [
        "4 SEO-Optimised Blogs",
        "400 Premium Backlinks",
        "20+ Target Keywords",
        "GBP Optimisation",
        "Competitor Analysis",
        "Technical SEO Audit",
        "Bi-Weekly Reports",
        "Local Citation Building",
      ],
      ideal: "Perfect for growing businesses",
    },
    {
      id: "pro",
      name: "Pro",
      price: "₹20,000",
      icon: FaStar,
      badge: null,
      features: [
        "8 SEO-Optimised Blogs",
        "500 Authority Backlinks",
        "30+ Target Keywords",
        "GBP Full Management",
        "Advanced Technical SEO",
        "Schema Markup",
        "Weekly Reporting & Calls",
        "Content Strategy Planning",
      ],
      ideal: "For established businesses scaling fast",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "₹30,000",
      icon: FaTrophy,
      badge: "Best Value",
      features: [
        "10 SEO-Optimised Blogs",
        "700 Premium Backlinks",
        "40+ Target Keywords",
        "GBP Full Management",
        "Complete Technical SEO",
        "Advanced Schema & Structured Data",
        "Dedicated Account Manager",
        "Weekly Strategy Calls",
        "Priority Support",
      ],
      ideal: "For large businesses & enterprises",
    },
  ];

  const contactInfo = [
    { icon: FaPhone, label: "Phone", value: "9470352144", href: "tel:9470352144" },
    { icon: FaEnvelope, label: "Email", value: "info@saninnovation.in", href: "mailto:info@saninnovation.in" },
    { icon: FaEnvelope, label: "Support", value: "support@saninnovation.in", href: "mailto:support@saninnovation.in" },
    { icon: FaMapMarkerAlt, label: "Location", value: "Ranchi, Jharkhand, India", href: "#" },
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
    <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-4">

        {/* ── HERO ── */}
        <section className="rounded-[5px] border border-white/8 bg-[#0f0f0f] px-6 py-8 md:px-10 md:py-10">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-[5px] mb-5">
                Get In Touch
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
                Let's grow your business with smarter{" "}
                <span className="text-blue-500">digital marketing.</span>
              </h1>
              <p className="text-[13px] text-gray-400 leading-relaxed">
                Choose a compact plan, schedule a quick call, or tell us what you need and we'll build a custom package around your growth goals.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Fast response within 24 hours", "Ranchi-first campaign design", "Clear pricing and deliverables", "Dedicated account coordination"].map((item) => (
                <div key={item} className="rounded-[5px] border border-white/8 bg-[#111] p-4 text-[12px] text-gray-400 flex items-start gap-2">
                  <FaCheckCircle size={11} className="text-blue-500 mt-0.5 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING PLANS ── */}
        <section>
          <div className="mb-6 text-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-3">Contact & Pricing</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Select a growth plan or request a custom campaign.</h2>
            <p className="mt-3 text-[13px] text-gray-400 max-w-2xl mx-auto">Designed for businesses in Ranchi and nearby markets, these packages focus on lead generation, local SEO, and measurable ROI.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-[5px] bg-[#0f0f0f] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111] ${
                    plan.badge ? "border border-blue-600/40" : "border border-white/8"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute right-4 top-4 rounded-[5px] bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                      {plan.badge}
                    </div>
                  )}
                  <div className="w-10 h-10 rounded-[5px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-blue-500" />
                  </div>
                  <h3 className="text-[15px] font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-[11px] text-gray-600">{plan.ideal}</p>
                  <div className="mt-4 flex items-end gap-2">
                    <span className="text-2xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-[12px] text-gray-600 mb-0.5">/ month</span>
                  </div>
                  <div className="my-4 h-px bg-white/8" />
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.slice(0, 5).map((feature, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-[12px] text-gray-400">
                        <FaCheckCircle size={11} className="text-blue-500 mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                    {plan.features.length > 5 && (
                      <li className="text-[11px] text-gray-600 pl-5">+{plan.features.length - 5} more included</li>
                    )}
                  </ul>
                  <a
                    href="#contact-form"
                    className="mt-auto inline-flex w-full items-center justify-center rounded-[5px] bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-[12px] font-semibold text-white transition"
                  >
                    Choose {plan.name}
                  </a>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-center text-[11px] text-gray-600">* Prices exclude GST. Custom enterprise packages available on request.</p>
        </section>

        {/* ── CONTACT SECTION ── */}
        <section id="contact-form" className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: Contact Info + Reasons */}
          <div className="space-y-4">
            <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
              <h2 className="text-[16px] font-bold text-white mb-1">Contact details</h2>
              <p className="text-[12px] text-gray-500 mb-5">Reach us directly or submit the form and our local marketing team will follow up quickly.</p>
              <div className="space-y-3">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.href}
                      className="group flex items-center gap-3 rounded-[5px] border border-white/8 bg-[#111] p-3.5 transition hover:border-blue-600/30 hover:bg-[#111]"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-[5px] bg-blue-600/10 border border-blue-600/20 shrink-0">
                        <Icon size={14} className="text-blue-500" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-gray-600">{info.label}</p>
                        <p className="mt-0.5 text-[13px] font-medium text-white">{info.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
              <h3 className="text-[15px] font-bold text-white mb-4">Why partner with us?</h3>
              <ul className="space-y-3">
                {[
                  "5+ years of digital marketing success in Jharkhand",
                  "Google & Meta certified advertising partners",
                  "Transparent reporting and no hidden fees",
                  "Dedicated campaign coordination for every client",
                  "Performance-focused delivery with clear ROI",
                  "Priority support for higher-tier packages",
                ].map((item, index) => (
                  <li key={index} className="flex gap-2.5 text-[12px] text-gray-400">
                    <FaCheckCircle size={11} className="text-blue-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-[5px] border border-white/8 bg-[#0f0f0f] p-6">
            {submitted ? (
              <div className="flex min-h-80 flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-[5px] bg-blue-600/10 border border-blue-600/30 flex items-center justify-center mb-5">
                  <FaCheckCircle size={24} className="text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Message sent</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed max-w-sm">
                  Thanks for reaching out. We'll contact you within 24 hours to discuss the best marketing plan for your business.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-blue-500 font-bold">Send a message</p>
                  <h3 className="mt-2 text-[18px] font-bold text-white">Start a new campaign</h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12px] font-medium text-gray-400">Full name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-[5px] border border-white/10 bg-[#111] px-4 py-2.5 text-[13px] text-white outline-none transition focus:border-blue-600/60 focus:ring-2 focus:ring-blue-600/20 placeholder:text-gray-700"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-medium text-gray-400">Phone number *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-[5px] border border-white/10 bg-[#111] px-4 py-2.5 text-[13px] text-white outline-none transition focus:border-blue-600/60 focus:ring-2 focus:ring-blue-600/20 placeholder:text-gray-700"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[12px] font-medium text-gray-400">Email address *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-[5px] border border-white/10 bg-[#111] px-4 py-2.5 text-[13px] text-white outline-none transition focus:border-blue-600/60 focus:ring-2 focus:ring-blue-600/20 placeholder:text-gray-700"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12px] font-medium text-gray-400">Service needed</span>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-[5px] border border-white/10 bg-[#111] px-4 py-2.5 text-[13px] text-white outline-none transition focus:border-blue-600/60 focus:ring-2 focus:ring-blue-600/20"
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
                    <span className="text-[12px] font-medium text-gray-400">Monthly budget</span>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-[5px] border border-white/10 bg-[#111] px-4 py-2.5 text-[13px] text-white outline-none transition focus:border-blue-600/60 focus:ring-2 focus:ring-blue-600/20"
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
                  <span className="text-[12px] font-medium text-gray-400">Tell us about your project</span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Describe your goals, current challenges, and ideal outcome..."
                    value={formData.message}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-[5px] border border-white/10 bg-[#111] px-4 py-2.5 text-[13px] text-white outline-none transition focus:border-blue-600/60 focus:ring-2 focus:ring-blue-600/20 resize-none placeholder:text-gray-700"
                  />
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-[5px] bg-blue-600 hover:bg-blue-700 px-5 py-3 text-[13px] font-semibold text-white shadow-[0_0_16px_rgba(37,99,235,0.4)] transition disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-3">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
                      Sending...
                    </span>
                  ) : (
                    <>Send Message <FaArrowRight size={11} className="ml-1.5" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}

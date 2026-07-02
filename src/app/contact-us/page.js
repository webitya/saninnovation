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
    <div className="page-container mx-auto contact-page w-full">
      {/* ── HERO ── */}
      <section className="relative w-full py-24 px-4 text-center overflow-hidden">
        <div className="contact-hero-glow" />
        <div className="contact-hero-glow2" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="contact-badge">Get In Touch</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mt-6 mb-6 leading-tight">
            Let&apos;s Grow Your{" "}
            <span className="text-gradient">Business Together</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Choose a plan that fits your goals, or reach out and we&apos;ll
            craft a custom strategy just for you.
          </p>
        </div>
      </section>

      {/* ── PRICING PLANS ── */}
      <section className="w-full py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our SEO{" "}
              <span className="text-gradient">Pricing Packages</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Transparent, performance-driven pricing. All packages include
              Google Business Profile (GBP) optimisation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div key={plan.id} className="pricing-card group relative">
                {plan.badge && (
                  <div
                    className={`pricing-badge bg-gradient-to-r ${plan.color}`}
                  >
                    {plan.badge}
                  </div>
                )}
                <div
                  className="pricing-glow"
                  style={{ background: plan.glow }}
                />
                <div className="relative z-10">
                  <div
                    className={`pricing-icon bg-gradient-to-br ${plan.color}`}
                  >
                    {plan.id === "starter" && "🚀"}
                    {plan.id === "growth" && "📈"}
                    {plan.id === "pro" && "⚡"}
                    {plan.id === "enterprise" && "👑"}
                  </div>
                  <h3 className="text-2xl font-bold mt-4 mb-1">{plan.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{plan.ideal}</p>
                  <div className="pricing-price-row">
                    <span
                      className={`pricing-price bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-gray-400 text-sm ml-1">
                      {plan.priceLabel}
                    </span>
                  </div>
                  <div className="pricing-divider" />
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, i) => (
                      <li key={i} className="pricing-feature">
                        <span
                          className={`pricing-check bg-gradient-to-r ${plan.color}`}
                        />
                        <span className="text-gray-300 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact-form"
                    className={`pricing-cta bg-gradient-to-r ${plan.color} hover:opacity-90 transition-opacity`}
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 mt-8 text-sm">
            * All prices are in Indian Rupees (INR). GST extra as applicable.
            Custom enterprise plans available on request.
          </p>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section id="contact-form" className="w-full py-20 px-4 relative">
        <div className="contact-section-glow" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Contact <span className="text-gradient">Us</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Fill in the form and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Info column */}
            <div className="space-y-8">
              <div className="glass p-8 rounded-3xl border border-white/10">
                <h3 className="text-2xl font-bold mb-6">
                  Get in <span className="text-gradient">Touch</span>
                </h3>
                <div className="space-y-5">
                  {contactInfo.map((info) => (
                    <a
                      key={info.label}
                      href={info.href}
                      className="contact-info-item group"
                    >
                      <div className="contact-info-icon">{info.icon}</div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">
                          {info.label}
                        </p>
                        <p className="text-white font-medium group-hover:text-accent transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass p-8 rounded-3xl border border-white/10">
                <h3 className="text-xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 text-gray-300 text-sm">
                  {[
                    "✅ 5+ Years of proven local expertise in Jharkhand",
                    "✅ Certified Google & Meta advertising partners",
                    "✅ Transparent reporting — no hidden fees",
                    "✅ Dedicated account manager for every client",
                    "✅ Results-driven with measurable ROI",
                    "✅ 24/7 priority support for enterprise clients",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form column */}
            <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="form-glow" />
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center relative z-10">
                  <div className="text-6xl mb-6">🎉</div>
                  <h3 className="text-3xl font-bold mb-4 text-gradient">
                    Thank You!
                  </h3>
                  <p className="text-gray-300 text-lg max-w-sm">
                    Your message has been received. Our team will contact you
                    within 24 hours to discuss your project.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 relative z-10"
                >
                  <h3 className="text-2xl font-bold mb-6">
                    Send Us a <span className="text-gradient">Message</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Service Needed</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="">Select a Service</option>
                        <option>SEO Services</option>
                        <option>Google Ads / PPC</option>
                        <option>Social Media Marketing</option>
                        <option>Website Development</option>
                        <option>UGC Video Services</option>
                        <option>Content Marketing</option>
                        <option>Custom Package</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Monthly Budget</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="">Select Budget</option>
                        <option>₹8,000 – Starter</option>
                        <option>₹15,000 – Growth</option>
                        <option>₹20,000 – Pro</option>
                        <option>₹30,000 – Enterprise</option>
                        <option>Custom Budget</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Tell us about your project
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Describe your business goals, current challenges, target audience..."
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="form-submit"
                  >
                    {loading ? (
                      <span className="flex items-center gap-3 justify-center">
                        <span className="submit-spinner" />
                        Sending...
                      </span>
                    ) : (
                      "Send Message →"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Hero */
        .contact-hero-glow {
          position: absolute;
          top: -100px;
          left: 50%;
          transform: translateX(-50%);
          width: 700px;
          height: 700px;
          background: radial-gradient(
            circle,
            rgba(59, 130, 246, 0.18) 0%,
            transparent 70%
          );
          pointer-events: none;
          z-index: 0;
        }
        .contact-hero-glow2 {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 400px;
          height: 400px;
          background: radial-gradient(
            circle,
            rgba(168, 85, 247, 0.12) 0%,
            transparent 70%
          );
          pointer-events: none;
          z-index: 0;
        }
        .contact-badge {
          display: inline-block;
          background: linear-gradient(135deg, #3b82f6, #a855f7);
          padding: 6px 20px;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: white;
        }

        /* Pricing Cards */
        .pricing-card {
          background: rgba(20, 20, 20, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 28px 24px;
          transition: transform 0.3s ease, border-color 0.3s ease,
            box-shadow 0.3s ease;
          overflow: hidden;
        }
        .pricing-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        }
        .pricing-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: white;
        }
        .pricing-glow {
          position: absolute;
          top: -40px;
          right: -40px;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          filter: blur(50px);
          opacity: 0.5;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .pricing-card:hover .pricing-glow {
          opacity: 0.85;
        }
        .pricing-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }
        .pricing-price-row {
          display: flex;
          align-items: flex-end;
          margin-bottom: 8px;
        }
        .pricing-price {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1;
        }
        .pricing-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
          margin: 16px 0;
        }
        .pricing-feature {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .pricing-check {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          flex-shrink: 0;
          background-size: contain;
          position: relative;
        }
        .pricing-check::after {
          content: "✓";
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 10px;
          font-weight: 900;
        }
        .pricing-cta {
          display: block;
          width: 100%;
          text-align: center;
          padding: 12px;
          border-radius: 999px;
          color: white;
          font-weight: 700;
          font-size: 0.95rem;
          text-decoration: none;
          transition: opacity 0.2s, transform 0.2s;
        }
        .pricing-cta:hover {
          transform: scale(1.02);
        }

        /* Contact section */
        .contact-section-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 500px;
          height: 500px;
          background: radial-gradient(
            circle,
            rgba(168, 85, 247, 0.08) 0%,
            transparent 70%
          );
          pointer-events: none;
        }
        .contact-info-item {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          transition: transform 0.2s ease;
        }
        .contact-info-item:hover {
          transform: translateX(4px);
        }
        .contact-info-icon {
          width: 44px;
          height: 44px;
          background: rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        /* Form */
        .form-glow {
          position: absolute;
          top: -80px;
          right: -80px;
          width: 300px;
          height: 300px;
          background: radial-gradient(
            circle,
            rgba(59, 130, 246, 0.1) 0%,
            transparent 70%
          );
          pointer-events: none;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-label {
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #9ca3af;
        }
        .form-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 12px 16px;
          color: white;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          appearance: auto;
        }
        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.25);
        }
        .form-input:focus {
          border-color: rgba(59, 130, 246, 0.6);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
        }
        .form-input option {
          background: #0a0a0a;
          color: white;
        }
        .form-submit {
          width: 100%;
          background: linear-gradient(135deg, #3b82f6, #a855f7);
          color: white;
          font-weight: 700;
          font-size: 1.05rem;
          padding: 14px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
        }
        .form-submit:hover:not(:disabled) {
          opacity: 0.92;
          transform: translateY(-2px);
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
        }
        .form-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .submit-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          display: inline-block;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import {
  FaCheckCircle,
  FaArrowRight,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaRegClock,
} from "react-icons/fa";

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
  const [errorMsg, setErrorMsg] = useState("");
  const [catalogServices, setCatalogServices] = useState([]);
  const [catalogPlans, setCatalogPlans] = useState([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  useEffect(() => {
    fetch("/api/catalog")
      .then((res) => res.json())
      .then((data) => {
        if (data?.success) {
          setCatalogServices(data.services || []);
          setCatalogPlans(data.pricingPlans || []);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingCatalog(false));
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setErrorMsg("Failed to submit enquiry. Please try again or call 9470352144.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try again or call 9470352144.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white">
      {/* 1. COMPACT HEADER */}
      <section className="w-full bg-grid-light py-7 sm:py-9 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto text-center space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0A2E4D] tracking-tight">
            Get in Touch With Our <span className="text-[#1463B8]">Ranchi Team</span>
          </h1>
          <p className="text-[14.5px] sm:text-[15.5px] text-[#475569] max-w-2xl mx-auto leading-relaxed">
            Share your goals for SEO, Google Ads, UGC video, or web development. We respond within 24 hours with clear, practical next steps.
          </p>
        </div>
      </section>

      {/* 2. SPLIT DETAILS & FORM */}
      <section className="w-full bg-grid-slate py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Info Column */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-lg p-6 flex flex-col justify-between shadow-xs">
            <div>
              <div className="bg-dots-sand border border-[#E2E8F0] rounded-lg p-3 mb-5 flex items-center justify-center">
                <img
                  src="/contact_us_illustration.png"
                  alt="San Innovation Ranchi Consultation"
                  className="w-full h-36 sm:h-40 object-contain mx-auto rounded"
                />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0A2E4D] mb-1.5">
                Direct Office Contacts
              </h2>
              <p className="text-[13.5px] text-[#475569] leading-relaxed mb-5">
                Prefer a quick phone call or WhatsApp discussion before filling out the form? Reach our Ranchi coordinators directly.
              </p>
            </div>

            <div className="space-y-3.5 pt-4 border-t border-[#E2E8F0] text-[13.5px]">
              <div className="flex items-start gap-3">
                <FaPhone size={12} className="text-[#F16336] mt-1 shrink-0" />
                <div>
                  <div className="text-[11.5px] font-medium text-[#64748B]">Phone / WhatsApp</div>
                  <a
                    href="tel:9470352144"
                    className="font-bold text-[#0A2E4D] hover:text-[#1463B8] transition-colors tabular-nums"
                  >
                    +91 9470352144
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope size={12} className="text-[#F16336] mt-1 shrink-0" />
                <div>
                  <div className="text-[11.5px] font-medium text-[#64748B]">Email Address</div>
                  <a
                    href="mailto:info@saninnovation.in"
                    className="font-bold text-[#1463B8] hover:underline break-all"
                  >
                    info@saninnovation.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt size={12} className="text-[#F16336] mt-1 shrink-0" />
                <div>
                  <div className="text-[11.5px] font-medium text-[#64748B]">Office Address</div>
                  <div className="font-semibold text-[#0A2E4D] leading-snug">
                    San Innovation Eservice Pvt. Ltd., Ranchi, Jharkhand 834001, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaRegClock size={12} className="text-[#F16336] mt-1 shrink-0" />
                <div>
                  <div className="text-[11.5px] font-medium text-[#64748B]">Working Hours</div>
                  <div className="font-medium text-[#475569]">
                    Mon – Sat · 10:00 AM to 7:00 PM IST
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 flex flex-col justify-center shadow-xs">
            {submitted ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center p-6">
                <div className="w-12 h-12 rounded-full bg-[#EEF5FC] text-[#1463B8] flex items-center justify-center mb-4">
                  <FaCheckCircle size={22} />
                </div>
                <h2 className="text-xl font-bold text-[#0A2E4D] mb-2">Enquiry Submitted</h2>
                <p className="text-[14px] text-[#475569] leading-relaxed max-w-md mb-5">
                  Thank you for contacting San Innovation. A dedicated strategist from our Ranchi team will reach out within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      service: "",
                      budget: "",
                      message: "",
                    });
                  }}
                  className="text-[13.5px] font-semibold text-[#1463B8] hover:underline cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-[#0A2E4D]">
                    Request a Customized Proposal
                  </h2>
                  <p className="text-[13.5px] text-[#64748B] mt-0.5">
                    Fill in your details below and we will prepare a clear roadmap for your business.
                  </p>
                </div>

                {errorMsg && (
                  <div className="rounded-md bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 text-[13px]">
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Rahul Verma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-[14px] text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1463B8] focus:border-[#1463B8] transition-all placeholder:text-[#94A3B8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-[14px] text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1463B8] focus:border-[#1463B8] transition-all placeholder:text-[#94A3B8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="rahul.verma@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-[14px] text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1463B8] focus:border-[#1463B8] transition-all placeholder:text-[#94A3B8]"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1"
                    >
                      Service Needed
                    </label>
                    {loadingCatalog ? (
                      <div
                        className="h-[38px] w-full rounded-md bg-[#E2E8F0] animate-pulse"
                        aria-label="Loading services list"
                      />
                    ) : (
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-[14px] text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1463B8] focus:border-[#1463B8] transition-all cursor-pointer"
                      >
                        <option value="">Select a service</option>
                        {catalogServices.map((s) => (
                          <option key={s._id || s.title} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Custom Package">Custom Package</option>
                      </select>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1"
                    >
                      Monthly / Project Budget
                    </label>
                    {loadingCatalog ? (
                      <div
                        className="h-[38px] w-full rounded-md bg-[#E2E8F0] animate-pulse"
                        aria-label="Loading packages list"
                      />
                    ) : (
                      <select
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-[14px] text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1463B8] focus:border-[#1463B8] transition-all cursor-pointer"
                      >
                        <option value="">Select budget</option>
                        {catalogPlans.slice(0, 6).map((p) => (
                          <option
                            key={p._id || p.name}
                            value={`₹${Number(p.basePrice).toLocaleString("en-IN")} + ${p.gstRate ?? 18}% GST (${p.name})`}
                          >
                            ₹{Number(p.basePrice).toLocaleString("en-IN")} + {p.gstRate ?? 18}% GST — {p.name}
                          </option>
                        ))}
                        <option value="Custom Budget">Custom Budget</option>
                      </select>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-semibold text-[#0A2E4D] mb-1"
                  >
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    placeholder="Describe your business, current marketing challenges, and target outcomes..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-[14px] text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#1463B8] focus:border-[#1463B8] transition-all resize-none placeholder:text-[#94A3B8]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-3 px-6 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 text-[14px]"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Send Message <FaArrowRight size={11} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. EMBEDDED MAP */}
      <section className="w-full bg-grid-light py-9 sm:py-11 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-[#0A2E4D]">
              Visit Our Ranchi Office
            </h2>
            <p className="text-[13.5px] text-[#64748B] mt-0.5">
              San Innovation E-Services Pvt. Ltd., Ranchi, Jharkhand
            </p>
          </div>
          <div className="border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs bg-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3161.599392042484!2d85.33054227455118!3d23.37717460300381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e16cc23002f7%3A0xba452fb3a66e3e3!2sSan%20Innovation%20E-Services%20Pvt.%20Ltd.!5e1!3m2!1sen!2sin!4v1784607803474!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="San Innovation Ranchi Office Map"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

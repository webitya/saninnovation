"use client";

import { useState } from "react";
import {
  FaCheckCircle,
  FaArrowRight,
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

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Failed to submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-[#fafafa] min-h-[85vh] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Main Grid: Left Side Image/Info, Right Side Form */}
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-stretch">
          
          {/* Left Column: Image & Details */}
          <div className="bg-white border border-gray-200 shadow-md rounded-sm p-6 flex flex-col justify-between">
            <div>
              <img
                src="/contact_us_illustration.png"
                alt="Contact us support"
                className="w-full max-w-sm h-auto object-contain mx-auto rounded-sm mb-6"
              />
              <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight mb-2 font-bold">Get in Touch</h1>
              <p className="text-xs text-gray-500 leading-relaxed mb-6">
                Have questions about our digital marketing, SEO, or PPC campaigns? Contact our Ranchi team for a strategy session.
              </p>
            </div>
            
            <div className="space-y-4 pt-6 border-t border-gray-150 text-xs">
              <div>
                <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Email Address</span>
                <a href="mailto:info@saninnovation.in" className="text-blue-600 font-bold hover:underline text-sm">
                  info@saninnovation.in
                </a>
              </div>
              
              <div>
                <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Office Address</span>
                <span className="text-gray-900 font-bold leading-relaxed">
                  San Innovation E-Services Pvt. Ltd., <br />
                  Ranchi, Jharkhand, India
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Form */}
          <div className="bg-white border border-gray-200 shadow-md rounded-sm p-6 flex flex-col justify-between">
            {submitted ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center text-center p-6">
                <div className="w-12 h-12 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 shadow-sm">
                  <FaCheckCircle size={18} className="text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-bold">Message Sent</h3>
                <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
                  Thank you for reaching out. We will contact you within 24 hours to discuss your digital strategy.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 font-bold">Start a new campaign</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Fill out your details to receive a customized proposal.</p>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">Full name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Rahul Verma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">Phone number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">Email address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="rahul.verma@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all placeholder:text-gray-400"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">Service needed</label>
                    <div className="relative">
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-sm pl-3 pr-8 py-2 text-xs text-gray-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all cursor-pointer"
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
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">Monthly budget</label>
                    <div className="relative">
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-sm pl-3 pr-8 py-2 text-xs text-gray-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all cursor-pointer"
                      >
                        <option value="">Select budget</option>
                        <option>₹8,000 – Starter</option>
                        <option>₹15,000 – Growth</option>
                        <option>₹20,000 – Pro</option>
                        <option>₹30,000 – Enterprise</option>
                        <option>Custom Budget</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">Tell us about your project</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Describe your goals, current challenges, and ideal outcome..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 outline-none focus:bg-white focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all resize-none placeholder:text-gray-400 animate-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-sm transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-3 text-xs"
                >
                  {loading ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/50 border-t-white" /> Sending...
                    </>
                  ) : (
                    <>Send Message <FaArrowRight size={10} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── EMBEDDED GOOGLE MAP ── */}
        <section className="w-full bg-white border border-gray-200 rounded-sm p-4 shadow-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3161.599392042484!2d85.33054227455118!3d23.37717460300381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e16cc23002f7%3A0xba452fb3a66e3e3!2sSan%20Innovation%20E-Services%20Pvt.%20Ltd.!5e1!3m2!1sen!2sin!4v1784607803474!5m2!1sen!2sin"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="rounded-sm shadow-sm"
          ></iframe>
        </section>

      </div>
    </div>
  );
}

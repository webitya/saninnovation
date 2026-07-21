"use client";

import { useState } from "react";
import Script from "next/script";
import {
  FaLock,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaCreditCard,
  FaShieldAlt,
  FaPrint,
  FaInfoCircle,
} from "react-icons/fa";

export default function PayOnlineClient() {
  // Form State
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "",
    amount: "",
  });

  // UI States
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [sdkError, setSdkWarning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("idle"); // 'idle' | 'processing' | 'success' | 'failed'
  const [errorMsg, setErrorMsg] = useState("");
  const [txDetails, setTxDetails] = useState(null);

  // Field Validation Errors
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!form.name.trim()) tempErrors.name = "Full name is required.";
    else if (form.name.trim().length < 3) tempErrors.name = "Name must be at least 3 characters.";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) tempErrors.email = "Email is required.";
    else if (!emailRegex.test(form.email)) tempErrors.email = "Please enter a valid email address.";

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!form.phone.trim()) tempErrors.phone = "Phone number is required.";
    else if (!phoneRegex.test(form.phone)) tempErrors.phone = "Enter a valid 10-digit Indian phone number.";

    if (!form.purpose) tempErrors.purpose = "Please select a purpose of payment.";

    if (!form.amount) tempErrors.amount = "Please enter the amount.";
    else if (isNaN(form.amount) || Number(form.amount) < 1) tempErrors.amount = "Amount must be at least ₹1.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleAmountSelect = (val) => {
    setForm((prev) => ({ ...prev, amount: val }));
    if (errors.amount) {
      setErrors((prev) => ({ ...prev, amount: "" }));
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!sdkLoaded || !window.Razorpay) {
      setErrorMsg("Razorpay SDK is loading. Please wait a moment and try again.");
      setPaymentStatus("failed");
      return;
    }

    setLoading(true);
    setPaymentStatus("processing");
    setErrorMsg("");

    try {
      // 1. Create order on the server
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: form.amount,
          purpose: form.purpose,
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
        }),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok || orderData.error) {
        throw new Error(orderData.error || "Failed to initiate payment transaction.");
      }

      // 2. Open Razorpay Checkout Modal
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "San Innovation",
        description: form.purpose,
        image: "https://saninnovation.in/logo.png",
        order_id: orderData.orderId,
        handler: async function (response) {
          // Triggered on payment success
          setVerificationLoading(true);
          try {
            const verifyRes = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...response,
                name: form.name,
                email: form.email,
                phone: form.phone,
                purpose: form.purpose,
                amount: Number(form.amount),
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              setTxDetails({
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                amount: form.amount,
                purpose: form.purpose,
                name: form.name,
                email: form.email,
                phone: form.phone,
                date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
              });
              setPaymentStatus("success");
            } else {
              throw new Error(verifyData.error || "Payment signature verification failed.");
            }
          } catch (err) {
            setErrorMsg(err.message || "Failed to verify transaction signature.");
            setPaymentStatus("failed");
          } finally {
            setVerificationLoading(false);
            setLoading(false);
          }
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        notes: {
          purpose: form.purpose,
        },
        theme: {
          color: "#2563eb", // San Innovation blue
        },
        modal: {
          ondismiss: function () {
            // Revert state if modal closed
            setLoading(false);
            setPaymentStatus("idle");
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error("Razorpay workflow error:", err);
      setErrorMsg(err.message || "An unexpected error occurred during checkout.");
      setPaymentStatus("failed");
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      purpose: "",
      amount: "",
    });
    setPaymentStatus("idle");
    setTxDetails(null);
    setErrorMsg("");
  };

  return (
    <>
      {/* Load Razorpay SDK Script */}
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setSdkLoaded(true)}
        onError={() => setSdkWarning(true)}
        strategy="afterInteractive"
      />

      <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col items-center print:py-0 print:px-0">
        
        {/* ── SUCCESS STATE ── */}
        {paymentStatus === "success" && txDetails && (
          <div className="w-full max-w-2xl bg-white border border-gray-200 shadow-lg rounded-sm p-6 sm:p-10 transition-all duration-300 print:border-none print:shadow-none print:p-0">
            
            {/* Success Header (Hidden in Print) */}
            <div className="flex flex-col items-center text-center pb-8 border-b border-gray-200 print:hidden">
              <FaCheckCircle className="text-emerald-500 text-6xl mb-4" />
              <h2 className="text-3xl font-extrabold text-gray-900">Payment Successful!</h2>
              <p className="text-gray-500 mt-2 text-sm">
                Thank you for your business. Your transaction has been completed and verified.
              </p>
            </div>

            {/* Print Only Header */}
            <div className="hidden print:flex flex-col items-center text-center pb-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">SAN INNOVATION</h1>
              <p className="text-xs text-gray-500 mt-1">Performance-Driven Digital Agency</p>
              <h2 className="text-lg font-semibold text-gray-800 mt-4">PAYMENT RECEIPT</h2>
            </div>

            {/* Receipt Content */}
            <div className="py-8 space-y-4 print:py-6">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest print:text-gray-500">
                Transaction Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:gap-6">
                <div>
                  <span className="block text-gray-400 text-xs uppercase tracking-wider">Customer Name</span>
                  <span className="font-semibold text-gray-900">{txDetails.name}</span>
                </div>
                <div>
                  <span className="block text-gray-400 text-xs uppercase tracking-wider">Email Address</span>
                  <span className="font-semibold text-gray-900">{txDetails.email}</span>
                </div>
                <div>
                  <span className="block text-gray-400 text-xs uppercase tracking-wider">Phone Number</span>
                  <span className="font-semibold text-gray-900">+91 {txDetails.phone}</span>
                </div>
                <div>
                  <span className="block text-gray-400 text-xs uppercase tracking-wider">Date & Time</span>
                  <span className="font-semibold text-gray-900">{txDetails.date}</span>
                </div>
                <div>
                  <span className="block text-gray-400 text-xs uppercase tracking-wider">Payment ID</span>
                  <span className="font-semibold font-mono text-blue-600 text-xs sm:text-sm">
                    {txDetails.paymentId}
                  </span>
                </div>
                <div>
                  <span className="block text-gray-400 text-xs uppercase tracking-wider">Order ID</span>
                  <span className="font-semibold font-mono text-gray-800 text-xs sm:text-sm">
                    {txDetails.orderId}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center bg-gray-50 border border-gray-200 rounded-sm p-4 sm:p-6">
                  <div>
                    <span className="block text-gray-400 text-xs uppercase tracking-wider">
                      Payment Purpose
                    </span>
                    <span className="font-bold text-gray-800 text-sm sm:text-base">
                      {txDetails.purpose}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-gray-400 text-xs uppercase tracking-wider">
                      Amount Paid
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                      ₹{Number(txDetails.amount).toLocaleString("en-IN")}.00
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Print Footer Details */}
            <div className="hidden print:block text-center pt-8 border-t border-gray-200 text-[10px] text-gray-400">
              <p>This is a computer-generated receipt and does not require a physical signature.</p>
              <p className="mt-1">San Innovation Eservice Pvt. Ltd. | Contact: info@saninnovation.in</p>
            </div>

            {/* Actions (Hidden in Print) */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4 pt-6 border-t border-gray-200 print:hidden">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-sm shadow-sm transition-colors cursor-pointer"
              >
                <FaPrint size={14} /> Print Receipt
              </button>
              <button
                onClick={handleReset}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-sm shadow-md transition-colors hover:shadow-lg cursor-pointer"
              >
                Pay Again
              </button>
            </div>
          </div>
        )}

        {/* ── FAILURE STATE ── */}
        {paymentStatus === "failed" && (
          <div className="w-full max-w-md bg-white border border-gray-200 shadow-lg rounded-sm p-8 sm:p-10 text-center">
            <FaTimesCircle className="text-red-500 text-6xl mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-gray-900">Payment Failed</h2>
            
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-sm p-4 my-6 text-left leading-relaxed">
              <strong>Error Info:</strong> {errorMsg || "The transaction was cancelled or declined by the provider."}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setPaymentStatus("idle")}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-sm shadow-sm cursor-pointer"
              >
                Retry Checkout
              </button>
              <button
                onClick={handleReset}
                className="w-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-sm shadow-sm transition-colors cursor-pointer"
              >
                Reset Form
              </button>
            </div>
          </div>
        )}

        {/* ── PROCESSING STATE (DURING ORDER SIGNATURE VERIFICATION) ── */}
        {paymentStatus === "processing" && verificationLoading && (
          <div className="w-full max-w-md bg-white border border-gray-200 shadow-lg rounded-sm p-10 text-center">
            <FaSpinner className="animate-spin text-blue-600 text-6xl mx-auto mb-6" />
            <h2 className="text-xl font-bold text-gray-900">Verifying Payment...</h2>
            <p className="text-gray-500 mt-2 text-sm">
              Please do not refresh the page or click back. We are verifying your transaction signature securely on our server.
            </p>
          </div>
        )}

        {/* ── FORM STATE ── */}
        {paymentStatus === "idle" && (
          <div className="w-full max-w-5xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-stretch">
            
            {/* Left Column: Form Card */}
            <div className="bg-white border border-gray-200 shadow-lg rounded-sm p-5 sm:p-6 transition-all flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="pb-4 mb-4 border-b border-gray-100 text-center">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">Pay Online</h1>
                  <p className="text-gray-500 mt-1 text-xs">
                    Pay securely for SEO, Web Development, & Digital Marketing campaigns.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handlePayment} className="space-y-3.5">
                  
                  {/* SDK Loading Warn */}
                  {sdkError && (
                    <div className="bg-amber-50 border border-amber-200 rounded-sm p-3 flex gap-3 text-xs text-amber-800">
                      <FaInfoCircle className="text-amber-600 text-base shrink-0 mt-0.5" />
                      <span>
                        Warning: Unable to load Razorpay. Please verify you have an active internet connection and ad-blockers are disabled.
                      </span>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="Rahul Verma"
                      className={`w-full bg-gray-50 border rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all ${
                        errors.name ? "border-red-500" : "border-gray-200"
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Email Address */}
                    <div>
                      <label htmlFor="email" className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleInputChange}
                        placeholder="rahul.verma@gmail.com"
                        className={`w-full bg-gray-50 border rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all ${
                          errors.email ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label htmlFor="phone" className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        className={`w-full bg-gray-50 border rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all ${
                          errors.phone ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Purpose */}
                  <div>
                    <label htmlFor="purpose" className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Purpose of Payment
                    </label>
                    <div className="relative">
                      <select
                        id="purpose"
                        name="purpose"
                        value={form.purpose}
                        onChange={handleInputChange}
                        className={`w-full appearance-none bg-gray-50 border rounded-sm pl-3 pr-8 py-2 text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all cursor-pointer ${
                          errors.purpose ? "border-red-500" : "border-gray-200"
                        }`}
                      >
                        <option value="" disabled>-- Select Service --</option>
                        <option value="SEO Services">SEO Services</option>
                        <option value="Google Ads & PPC">Google Ads & PPC</option>
                        <option value="UGC Video Services">UGC Video Services</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Custom Digital Campaign">Custom Digital Campaign</option>
                        <option value="Other / Invoice Payment">Other / Invoice Payment</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                    {errors.purpose && <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>}
                  </div>

                  {/* Amount */}
                  <div>
                    <label htmlFor="amount" className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Amount (INR)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">₹</span>
                      <input
                        id="amount"
                        type="number"
                        name="amount"
                        value={form.amount}
                        onChange={handleInputChange}
                        placeholder="Enter amount"
                        className={`w-full bg-gray-50 border rounded-sm pl-7 pr-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all ${
                          errors.amount ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                    </div>
                    {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}

                    {/* Quick Select Chips */}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {[1000, 5000, 10000, 25000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleAmountSelect(val.toString())}
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-sm border transition-all cursor-pointer ${
                            form.amount === val.toString()
                              ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                              : "bg-gray-50 border-gray-200 text-gray-500 hover:text-black hover:bg-gray-100"
                          }`}
                        >
                          ₹{val.toLocaleString("en-IN")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-sm transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-3"
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="animate-spin text-sm" /> Initiating Gateway...
                      </>
                    ) : (
                      <>
                        <FaCreditCard size={12} /> Pay Now
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Security Badges */}
              <div className="pt-4 mt-4 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] text-gray-400 sm:text-xs">
                <span className="flex items-center gap-1.5 font-medium">
                  <FaShieldAlt className="text-emerald-500" /> SSL Encrypted
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <FaLock className="text-emerald-500" /> PCI-DSS Compliant
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <FaCheckCircle className="text-emerald-500" /> 100% Secure
                </span>
              </div>
            </div>

            {/* Right Column: Illustration Banner */}
            <div className="hidden lg:flex flex-col items-center justify-center bg-white border border-gray-200 shadow-lg rounded-sm p-6 text-center h-full">
              <img
                src="/secure_payment_illustration.png"
                alt="Secure Payments"
                className="w-full max-w-sm h-auto object-contain rounded-sm mb-4"
              />
              <p className="text-xs font-bold text-gray-700 uppercase tracking-widest">SSL Encrypted Payment Gateway</p>
              <p className="text-[11px] text-gray-500 mt-2.5 leading-relaxed max-w-xs">
                Your transaction is protected using 256-bit bank-grade encryption for direct settlement of campaign milestones.
              </p>
            </div>

          </div>
        )}
      </div>
    </>
  );
}

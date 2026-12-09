"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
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

const packagePresets = [
  { label: "SEO Package (1-Year)", base: 24000 },
  { label: "SEO + Website Package", base: 28000 },
  { label: "SEO Monthly (Starter)", base: 8000 },
  { label: "Google Ads & PPC (Essentials)", base: 10000 },
  { label: "UGC Video Services (Basic)", base: 12000 },
  { label: "Website Development", base: 15000 },
];

export default function PayOnlineClient() {
  const searchParams = useSearchParams();

  const initialPurpose = searchParams.get("purpose") || "";
  const initialBase = searchParams.get("base") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: initialPurpose,
    baseAmount: initialBase,
  });

  const [includeGst, setIncludeGst] = useState(true);
  const [sdkLoaded, setSdkLoaded] = useState(
    () => typeof window !== "undefined" && typeof window.Razorpay === "function"
  );
  const [sdkError, setSdkWarning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [txDetails, setTxDetails] = useState(null);
  const [errors, setErrors] = useState({});

  const numericBase = Number(form.baseAmount) > 0 ? Number(form.baseAmount) : 0;
  const gstAmount = includeGst ? Math.round(numericBase * 0.18) : 0;
  const totalPayable = numericBase + gstAmount;

  const validate = () => {
    const tempErrors = {};
    if (!form.name.trim()) tempErrors.name = "Full name is required.";
    else if (form.name.trim().length < 3)
      tempErrors.name = "Name must be at least 3 characters.";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) tempErrors.email = "Email is required.";
    else if (!emailRegex.test(form.email))
      tempErrors.email = "Please enter a valid email address.";

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!form.phone.trim()) tempErrors.phone = "Phone number is required.";
    else if (!phoneRegex.test(form.phone))
      tempErrors.phone = "Enter a valid 10-digit Indian phone number.";

    if (!form.purpose) tempErrors.purpose = "Please select a service or payment purpose.";

    if (!form.baseAmount) tempErrors.baseAmount = "Please enter the amount.";
    else if (Number.isNaN(Number(form.baseAmount)) || Number(form.baseAmount) < 1)
      tempErrors.baseAmount = "Amount must be at least ₹1.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePresetSelect = (preset) => {
    setForm((prev) => ({
      ...prev,
      purpose: preset.label,
      baseAmount: String(preset.base),
    }));
    setIncludeGst(true);
    setErrors((prev) => ({ ...prev, purpose: "", baseAmount: "" }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const razorpayAvailable =
      typeof window !== "undefined" && typeof window.Razorpay === "function";

    if (!razorpayAvailable && !sdkLoaded) {
      setErrorMsg(
        "Razorpay checkout script is still loading or blocked. Please wait a moment and try again."
      );
      setPaymentStatus("failed");
      return;
    }

    setLoading(true);
    setPaymentStatus("processing");
    setErrorMsg("");

    try {
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: totalPayable,
          baseAmount: numericBase,
          gstAmount,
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

      const options = {
        key: orderData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "San Innovation Eservice Pvt. Ltd.",
        description: `${form.purpose}${includeGst ? " (Incl. 18% GST)" : ""}`,
        image:
          typeof window !== "undefined"
            ? `${window.location.origin}/saninnovationlogo.jpeg`
            : "/saninnovationlogo.jpeg",
        order_id: orderData.orderId,
        handler: async function (response) {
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
                amount: totalPayable,
                baseAmount: numericBase,
                gstAmount,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              setTxDetails({
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                baseAmount: numericBase,
                gstAmount,
                amount: totalPayable,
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
          baseAmount: String(numericBase),
          gstAmount: String(gstAmount),
        },
        theme: {
          color: "#0A2E4D",
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            setPaymentStatus("idle");
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on("payment.failed", function (response) {
        const desc =
          response?.error?.description ||
          response?.error?.reason ||
          "Payment was declined by your bank or card issuer.";
        setErrorMsg(desc);
        setPaymentStatus("failed");
        setLoading(false);
      });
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
      baseAmount: "",
    });
    setIncludeGst(true);
    setPaymentStatus("idle");
    setTxDetails(null);
    setErrorMsg("");
  };

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setSdkLoaded(true)}
        onError={() => setSdkWarning(true)}
        strategy="afterInteractive"
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center print:py-0 print:px-0">
        {/* SUCCESS RECEIPT */}
        {paymentStatus === "success" && txDetails && (
          <div className="w-full max-w-2xl bg-white border border-[#E2E8F0] shadow-xs rounded-lg p-7 sm:p-10 print:border-none print:shadow-none print:p-0">
            <div className="flex flex-col items-center text-center pb-8 border-b border-[#E2E8F0] print:hidden">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <FaCheckCircle size={32} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D]">
                Payment Successful
              </h2>
              <p className="text-[#475569] mt-2 text-[14.5px]">
                Thank you for your payment. Your transaction has been verified and recorded.
              </p>
            </div>

            <div className="hidden print:flex flex-col items-center text-center pb-6 border-b border-[#E2E8F0]">
              <h1 className="text-2xl font-bold text-[#0A2E4D]">
                SAN INNOVATION ESERVICE PVT. LTD.
              </h1>
              <p className="text-xs text-[#64748B] mt-1">
                Ranchi, Jharkhand 834001 · www.saninnovation.in
              </p>
              <h2 className="text-base font-semibold text-[#0A2E4D] mt-4">TAX INVOICE / RECEIPT</h2>
            </div>

            <div className="py-8 space-y-5 print:py-6">
              <h3 className="text-[13px] font-bold text-[#64748B] tracking-wide">
                Transaction Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[14px]">
                <div>
                  <span className="block text-[#64748B] text-[12px]">Customer Name</span>
                  <span className="font-semibold text-[#0A2E4D]">{txDetails.name}</span>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[12px]">Email Address</span>
                  <span className="font-semibold text-[#0A2E4D]">{txDetails.email}</span>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[12px]">Phone Number</span>
                  <span className="font-semibold text-[#0A2E4D] tabular-nums">
                    +91 {txDetails.phone}
                  </span>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[12px]">Date &amp; Time</span>
                  <span className="font-semibold text-[#0A2E4D]">{txDetails.date}</span>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[12px]">Payment ID</span>
                  <span className="font-semibold font-mono text-[#1463B8] text-[13px]">
                    {txDetails.paymentId}
                  </span>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[12px]">Order ID</span>
                  <span className="font-semibold font-mono text-[#0A2E4D] text-[13px]">
                    {txDetails.orderId}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
                <div className="bg-[#F7F9FC] border border-[#E2E8F0] rounded-lg p-5 space-y-3">
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-[#475569]">Service / Purpose</span>
                    <span className="font-bold text-[#0A2E4D]">{txDetails.purpose}</span>
                  </div>
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-[#475569]">Base Price</span>
                    <span className="font-semibold text-[#0A2E4D] tabular-nums">
                      ₹{Number(txDetails.baseAmount).toLocaleString("en-IN")}.00
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[14px]">
                    <span className="text-[#475569]">GST @ 18%</span>
                    <span className="font-semibold text-[#0A2E4D] tabular-nums">
                      ₹{Number(txDetails.gstAmount).toLocaleString("en-IN")}.00
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#E2E8F0] flex justify-between items-center">
                    <span className="font-bold text-[#0A2E4D] text-[15px]">Total Paid (INR)</span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#0A2E4D] tabular-nums">
                      ₹{Number(txDetails.amount).toLocaleString("en-IN")}.00
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden print:block text-center pt-8 border-t border-[#E2E8F0] text-[11px] text-[#64748B]">
              <p>This is a computer-generated receipt and does not require a physical signature.</p>
              <p className="mt-1">San Innovation Eservice Pvt. Ltd. | info@saninnovation.in</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 mt-4 pt-6 border-t border-[#E2E8F0] print:hidden">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] text-[#0A2E4D] font-semibold py-3 px-6 rounded-md transition-colors cursor-pointer text-[14px]"
              >
                <FaPrint size={14} /> Print Receipt
              </button>
              <button
                onClick={handleReset}
                className="flex-1 bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-3 px-6 rounded-md transition-colors cursor-pointer text-[14px]"
              >
                Make Another Payment
              </button>
            </div>
          </div>
        )}

        {/* FAILURE STATE */}
        {paymentStatus === "failed" && (
          <div className="w-full max-w-md bg-white border border-[#E2E8F0] shadow-xs rounded-lg p-8 text-center">
            <FaTimesCircle className="text-red-500 text-5xl mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-[#0A2E4D]">Payment Failed</h2>

            <div className="bg-red-50 border border-red-200 text-red-700 text-[13.5px] rounded-md p-4 my-6 text-left leading-relaxed">
              <strong>Details:</strong>{" "}
              {errorMsg || "The transaction was cancelled or declined by the payment provider."}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setPaymentStatus("idle")}
                className="w-full bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-3 px-6 rounded-md cursor-pointer text-[14px]"
              >
                Retry Checkout
              </button>
              <button
                onClick={handleReset}
                className="w-full border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] text-[#0A2E4D] font-semibold py-3 px-6 rounded-md transition-colors cursor-pointer text-[14px]"
              >
                Reset Form
              </button>
            </div>
          </div>
        )}

        {/* PROCESSING STATE */}
        {paymentStatus === "processing" && verificationLoading && (
          <div className="w-full max-w-md bg-white border border-[#E2E8F0] shadow-xs rounded-lg p-10 text-center">
            <FaSpinner className="animate-spin text-[#1463B8] text-5xl mx-auto mb-5" />
            <h2 className="text-xl font-bold text-[#0A2E4D]">Verifying Payment...</h2>
            <p className="text-[#475569] mt-2 text-[14px] leading-relaxed">
              Please do not refresh or close this tab while we confirm your transaction signature securely.
            </p>
          </div>
        )}

        {/* IDLE FORM STATE */}
        {paymentStatus === "idle" && (
          <div className="w-full grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Payment Form */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] shadow-xs rounded-lg p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="pb-4 mb-4 border-b border-[#E2E8F0]">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D]">
                    Pay Online Securely
                  </h1>
                  <p className="text-[#475569] mt-1 text-[13.5px]">
                    Select a service package or enter your invoice amount. 18% GST is calculated transparently below.
                  </p>
                </div>

                <form onSubmit={handlePayment} className="space-y-3.5">
                  {sdkError && (
                    <div className="bg-amber-50 border border-amber-200 rounded-md p-3.5 flex gap-3 text-[13px] text-amber-800">
                      <FaInfoCircle className="text-amber-600 text-base shrink-0 mt-0.5" />
                      <span>
                        Unable to load Razorpay checkout. Please verify your internet connection and disable ad-blockers for this page.
                      </span>
                    </div>
                  )}

                  {/* Quick Package Presets */}
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#475569] mb-2">
                      Quick Select Package (Base + 18% GST)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {packagePresets.map((preset) => {
                        const active =
                          form.purpose === preset.label &&
                          Number(form.baseAmount) === preset.base;
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => handlePresetSelect(preset)}
                            className={`text-left px-3.5 py-2.5 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-2 text-[13px] ${
                              active
                                ? "bg-[#0A2E4D] border-[#0A2E4D] text-white"
                                : "bg-[#F7F9FC] border-[#CBD5E1] text-[#0A2E4D] hover:bg-white"
                            }`}
                          >
                            <span className="font-semibold truncate">{preset.label}</span>
                            <span
                              className={`tabular-nums shrink-0 font-bold ${
                                active ? "text-[#F16336]" : "text-[#1463B8]"
                              }`}
                            >
                              ₹{preset.base.toLocaleString("en-IN")}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[13px] font-semibold text-[#0A2E4D] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="Rahul Verma"
                      className={`w-full bg-[#F7F9FC] border rounded-md px-3.5 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8] transition-all ${
                        errors.name ? "border-red-500" : "border-[#CBD5E1]"
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13px] font-semibold text-[#0A2E4D] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleInputChange}
                        placeholder="rahul.verma@gmail.com"
                        className={`w-full bg-[#F7F9FC] border rounded-md px-3.5 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8] transition-all ${
                          errors.email ? "border-red-500" : "border-[#CBD5E1]"
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13px] font-semibold text-[#0A2E4D] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        className={`w-full bg-[#F7F9FC] border rounded-md px-3.5 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8] transition-all ${
                          errors.phone ? "border-red-500" : "border-[#CBD5E1]"
                        }`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="purpose"
                        className="block text-[13px] font-semibold text-[#0A2E4D] mb-1.5"
                      >
                        Purpose of Payment *
                      </label>
                      <input
                        id="purpose"
                        type="text"
                        name="purpose"
                        value={form.purpose}
                        onChange={handleInputChange}
                        placeholder="e.g. SEO Package (1-Year)"
                        className={`w-full bg-[#F7F9FC] border rounded-md px-3.5 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8] transition-all ${
                          errors.purpose ? "border-red-500" : "border-[#CBD5E1]"
                        }`}
                      />
                      {errors.purpose && (
                        <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="baseAmount"
                        className="block text-[13px] font-semibold text-[#0A2E4D] mb-1.5"
                      >
                        Service Amount (INR) *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-[14px] font-semibold">
                          ₹
                        </span>
                        <input
                          id="baseAmount"
                          type="number"
                          name="baseAmount"
                          value={form.baseAmount}
                          onChange={handleInputChange}
                          placeholder="24000"
                          className={`w-full bg-[#F7F9FC] border rounded-md pl-8 pr-3.5 py-2.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1463B8] transition-all tabular-nums ${
                            errors.baseAmount ? "border-red-500" : "border-[#CBD5E1]"
                          }`}
                        />
                      </div>
                      {errors.baseAmount && (
                        <p className="text-red-500 text-xs mt-1">{errors.baseAmount}</p>
                      )}
                    </div>
                  </div>

                  {/* GST Calculation Summary Box */}
                  <div className="rounded-lg bg-[#FDF8F2] border border-[#E2E8F0] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0A2E4D] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeGst}
                          onChange={(e) => setIncludeGst(e.target.checked)}
                          className="w-4 h-4 accent-[#F16336] rounded cursor-pointer"
                        />
                        Add 18% GST (Standard Tax)
                      </label>
                      <span className="text-[12px] text-[#64748B]">
                        {includeGst ? "GST charged extra at 18%" : "Custom GST-inclusive total"}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5 text-[13.5px]">
                      <div className="flex justify-between text-[#475569]">
                        <span>Base Service Price</span>
                        <span className="font-semibold text-[#0A2E4D] tabular-nums">
                          ₹{numericBase.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#475569]">
                        <span>GST @ 18%</span>
                        <span className="font-semibold text-[#0A2E4D] tabular-nums">
                          ₹{gstAmount.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#E2E8F0] text-[15px] font-extrabold text-[#0A2E4D]">
                        <span>Total Payable via Razorpay</span>
                        <span className="text-[#F16336] tabular-nums">
                          ₹{totalPayable.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold py-3.5 px-6 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-[14.5px]"
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="animate-spin text-sm" /> Initiating Razorpay...
                      </>
                    ) : (
                      <>
                        <FaCreditCard size={13} />
                        {totalPayable > 0
                          ? `Pay ₹${totalPayable.toLocaleString("en-IN")} Now`
                          : "Proceed to Pay"}
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="pt-5 mt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-[#64748B]">
                <span className="flex items-center gap-1.5 font-medium">
                  <FaShieldAlt className="text-emerald-600" /> SSL Encrypted
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <FaLock className="text-emerald-600" /> PCI-DSS Compliant
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <FaCheckCircle className="text-emerald-600" /> Verified Razorpay Checkout
                </span>
              </div>
            </div>

            {/* Right Deep Navy Security Panel */}
            <div className="flex lg:col-span-5 flex-col items-center justify-center bg-grid-navy text-white rounded-lg p-6 sm:p-7 text-center shadow-[0_14px_36px_rgba(6,26,44,0.2)]">
              <div className="bg-white rounded-lg p-4 mb-5 w-full max-w-xs">
                <img
                  src="/secure_payment_illustration.png"
                  alt="Secure Payments"
                  className="w-full h-36 sm:h-40 object-contain rounded"
                />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white mb-1.5">
                256-Bit Encrypted Razorpay Checkout
              </h2>
              <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed max-w-xs mb-5">
                Pay securely via UPI, Credit/Debit Cards, or Net Banking. Instant digital receipt with itemized 18% GST breakdown generated on completion.
              </p>
              <div className="w-full max-w-xs border-t border-white/15 pt-4 text-left space-y-2 text-[13px] text-[#CBD5E1]">
                <div className="flex justify-between gap-2">
                  <span>SEO Package (1-Year)</span>
                  <span className="font-semibold text-white tabular-nums shrink-0">₹28,320 incl. GST</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>SEO + Website Package</span>
                  <span className="font-semibold text-white tabular-nums shrink-0">₹33,040 incl. GST</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

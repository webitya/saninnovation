"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  FaSignOutAlt,
  FaEnvelope,
  FaMoneyBillWave,
  FaBlog,
  FaTrash,
  FaSpinner,
  FaBold,
  FaItalic,
  FaListUl,
  FaListOl,
  FaLink,
  FaYoutube,
  FaImage,
  FaSearch,
  FaPlus,
  FaCode,
  FaEye,
  FaTimes,
  FaCheck,
  FaTags,
  FaSync,
  FaExternalLinkAlt,
  FaBars,
  FaPhone,
  FaWhatsapp,
  FaLayerGroup,
} from "react-icons/fa";
import AdminCatalogManager from "@/components/admin/AdminCatalogManager";
import AdminSiteContentManager from "@/components/admin/AdminSiteContentManager";

const LEAD_STATUS_OPTIONS = ["New", "Contacted", "Converted", "Archived"];

export default function AdminDashboard() {
  const [authStatus, setAuthStatus] = useState("loading");
  const [activeTab, setActiveTab] = useState("leads"); // leads | payments | catalog | blogs
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // MongoDB Data States
  const [leads, setLeads] = useState([]);
  const [payments, setPayments] = useState([]);
  const [services, setServices] = useState([]);
  const [pricingPlans, setPricingPlans] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [fetchError, setFetchError] = useState("");

  // Search / Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("All");

  // Detailed Modals
  const [selectedLead, setSelectedLead] = useState(null);
  const [leadNotesDraft, setLeadNotesDraft] = useState("");
  const [savingLead, setSavingLead] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Blog Editor State
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: "",
    slug: "",
    metaTitle: "",
    metaDescription: "",
    excerpt: "",
    thumbnailUrl: "",
    content: "",
  });
  const [editorMode, setEditorMode] = useState("rich");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [blogSubmitting, setBlogSubmitting] = useState(false);
  const [blogSuccess, setBlogSuccess] = useState("");
  const [blogError, setBlogError] = useState("");
  const editorRef = useRef(null);

  // 1. Fetch All MongoDB Data
  const fetchAllData = useCallback(async () => {
    setLoadingData(true);
    setFetchError("");
    try {
      const [leadsRes, paymentsRes, servicesRes, pricingRes, contentRes, blogsRes] = await Promise.all([
        fetch("/api/admin/leads"),
        fetch("/api/admin/payments"),
        fetch("/api/admin/services"),
        fetch("/api/admin/pricing"),
        fetch("/api/admin/content"),
        fetch("/api/admin/blogs"),
      ]);

      if (
        leadsRes.status === 401 ||
        paymentsRes.status === 401 ||
        servicesRes.status === 401 ||
        pricingRes.status === 401 ||
        contentRes.status === 401
      ) {
        window.location.href = "/admin-login";
        return;
      }

      const [leadsData, paymentsData, servicesData, pricingData, contentData, blogsData] =
        await Promise.all([
          leadsRes.json(),
          paymentsRes.json(),
          servicesRes.json(),
          pricingRes.json(),
          contentRes.json(),
          blogsRes.json(),
        ]);

      if (leadsRes.ok) setLeads(leadsData.leads || []);
      if (paymentsRes.ok) setPayments(paymentsData.payments || []);
      if (servicesRes.ok) setServices(servicesData.services || []);
      if (pricingRes.ok) setPricingPlans(pricingData.pricingPlans || []);
      if (contentRes.ok) {
        setFaqs(contentData.faqs || []);
        setTestimonials(contentData.testimonials || []);
        setTeamMembers(contentData.teamMembers || []);
      }
      if (blogsRes.ok) setBlogs(blogsData.blogs || []);
    } catch (err) {
      console.error("Admin fetch error:", err);
      setFetchError("Could not retrieve latest MongoDB records. Please click Refresh.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  // 2. Verify Session & Load Initial MongoDB Data
  useEffect(() => {
    const initAdmin = async () => {
      try {
        const res = await fetch("/api/admin/check-auth");
        const data = await res.json();
        if (res.ok && data.authenticated) {
          setAuthStatus("verified");
          await fetchAllData();
        } else {
          window.location.href = "/admin-login";
        }
      } catch {
        window.location.href = "/admin-login";
      }
    };
    initAdmin();
  }, [fetchAllData]);

  // 3. Logout
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (res.ok) window.location.href = "/admin-login";
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // 4. Leads Actions
  const handleUpdateLeadStatus = async (id, status, notes) => {
    setSavingLead(true);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, notes }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) =>
            l._id === id
              ? { ...l, ...(status ? { status } : {}), ...(notes !== undefined ? { notes } : {}) }
              : l
          )
        );
        if (selectedLead && selectedLead._id === id) {
          setSelectedLead((prev) => ({
            ...prev,
            ...(status ? { status } : {}),
            ...(notes !== undefined ? { notes } : {}),
          }));
        }
      }
    } catch {
      alert("Failed to update lead.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleDeleteLead = async (id) => {
    if (!confirm("Delete this enquiry lead permanently from MongoDB?")) return;
    try {
      const res = await fetch("/api/admin/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((lead) => lead._id !== id));
        if (selectedLead && selectedLead._id === id) setSelectedLead(null);
      } else {
        alert("Failed to delete lead.");
      }
    } catch {
      alert("Error deleting lead.");
    }
  };

  const handleDeletePayment = async (id) => {
    if (!confirm("Delete this payment log from MongoDB?")) return;
    try {
      const res = await fetch("/api/admin/payments", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setPayments((prev) => prev.filter((p) => p._id !== id));
        if (selectedPayment && selectedPayment._id === id) setSelectedPayment(null);
      }
    } catch {
      alert("Error deleting payment record.");
    }
  };

  // 5. Blog Helpers
  const handleTitleChange = (e) => {
    const titleVal = e.target.value;
    const slugVal = titleVal
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();

    setBlogForm((prev) => ({
      ...prev,
      title: titleVal,
      slug: slugVal,
      metaTitle: titleVal,
    }));
  };

  const handleThumbnailUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingImage(true);
    setBlogError("");
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.success) {
        setBlogForm((prev) => ({ ...prev, thumbnailUrl: data.url }));
      } else {
        setBlogError(data.error || "Failed to upload image.");
      }
    } catch {
      setBlogError("Network error during image upload.");
    } finally {
      setUploadingImage(false);
    }
  };

  const execEditorCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setBlogForm((prev) => ({ ...prev, content: editorRef.current.innerHTML }));
    }
  };

  const handleLinkInsert = () => {
    const url = prompt("Enter hyperlink URL:");
    if (url) execEditorCommand("createLink", url);
  };

  const handleYoutubeEmbed = () => {
    const url = prompt("Enter YouTube video URL:");
    if (!url) return;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (!match || match[2].length !== 11) {
      alert("Could not extract a valid 11-digit YouTube video ID.");
      return;
    }
    const iframeHtml = `<div class="relative pb-[56.25%] h-0 my-5 rounded-md overflow-hidden border border-gray-200" contenteditable="false"><iframe class="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/${match[2]}" frameborder="0" allowfullscreen></iframe></div><p></p>`;
    execEditorCommand("insertHTML", iframeHtml);
  };

  useEffect(() => {
    if (editorMode === "rich" && editorRef.current && editorRef.current.innerHTML !== blogForm.content) {
      editorRef.current.innerHTML = blogForm.content;
    }
  }, [editorMode, blogForm.content]);

  const handlePublishBlog = async (e) => {
    e.preventDefault();
    setBlogError("");
    setBlogSuccess("");
    setBlogSubmitting(true);
    const isEdit = Boolean(editingBlogId);
    const payload = isEdit ? { ...blogForm, id: editingBlogId } : blogForm;

    try {
      const res = await fetch("/api/admin/blogs", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBlogSuccess(isEdit ? "Blog article updated!" : "Blog article published!");
        if (isEdit) {
          setBlogs((prev) =>
            prev.map((b) => (b._id === editingBlogId ? { ...b, ...blogForm } : b))
          );
        } else {
          setBlogs((prev) => [
            { ...blogForm, _id: data.blogId, createdAt: new Date().toISOString() },
            ...prev,
          ]);
        }
        setBlogForm({
          title: "",
          slug: "",
          metaTitle: "",
          metaDescription: "",
          excerpt: "",
          thumbnailUrl: "",
          content: "",
        });
        setEditingBlogId(null);
        if (editorRef.current) editorRef.current.innerHTML = "";
        setTimeout(() => {
          setShowBlogForm(false);
          setBlogSuccess("");
        }, 1200);
      } else {
        setBlogError(data.error || "Failed to save article.");
      }
    } catch {
      setBlogError("Network error occurred.");
    } finally {
      setBlogSubmitting(false);
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlogId(blog._id);
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      metaTitle: blog.metaTitle || blog.title,
      metaDescription: blog.metaDescription || blog.excerpt || "",
      excerpt: blog.excerpt || "",
      thumbnailUrl: blog.thumbnailUrl || "",
      content: blog.content,
    });
    setShowBlogForm(true);
    setTimeout(() => {
      if (editorRef.current) editorRef.current.innerHTML = blog.content;
    }, 80);
  };

  const handleDeleteBlog = async (id) => {
    if (!confirm("Delete this blog article permanently?")) return;
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) setBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } catch {
      alert("Error deleting blog.");
    }
  };

  // Computed Aggregates & Filters
  const q = searchTerm.toLowerCase();
  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name?.toLowerCase().includes(q) ||
      l.email?.toLowerCase().includes(q) ||
      l.phone?.toLowerCase().includes(q) ||
      l.service?.toLowerCase().includes(q);
    const matchesStatus = leadStatusFilter === "All" || (l.status || "New") === leadStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredPayments = payments.filter(
    (p) =>
      p.name?.toLowerCase().includes(q) ||
      p.email?.toLowerCase().includes(q) ||
      p.phone?.toLowerCase().includes(q) ||
      p.purpose?.toLowerCase().includes(q) ||
      p.paymentId?.toLowerCase().includes(q) ||
      p.orderId?.toLowerCase().includes(q)
  );

  const filteredBlogs = blogs.filter((b) => b.title?.toLowerCase().includes(q));

  const totalRevenue = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const totalBaseRevenue = payments.reduce((sum, p) => sum + (Number(p.baseAmount) || 0), 0);
  const totalGstCollected = payments.reduce((sum, p) => sum + (Number(p.gstAmount) || 0), 0);

  if (authStatus === "loading") {
    return (
      <div className="w-full min-h-screen bg-grid-slate flex flex-col items-center justify-center">
        <FaSpinner className="animate-spin text-[#1463B8] text-4xl mb-3" />
        <p className="text-[#475569] font-semibold text-sm">Validating session...</p>
      </div>
    );
  }

  const navItems = [
    { id: "leads", label: "Enquiry Leads", icon: FaEnvelope, count: leads.length },
    { id: "payments", label: "Payments", icon: FaMoneyBillWave, count: payments.length },
    {
      id: "catalog",
      label: "Services & Pricing",
      icon: FaTags,
      count: services.length + pricingPlans.length,
    },
    {
      id: "content",
      label: "FAQs, Team & Reviews",
      icon: FaLayerGroup,
      count: faqs.length + testimonials.length + teamMembers.length,
    },
    { id: "blogs", label: "Blogs", icon: FaBlog, count: blogs.length },
  ];

  return (
    <div className="w-full min-h-screen lg:h-screen bg-grid-slate flex flex-col lg:flex-row text-[#0F172A] lg:overflow-hidden">
      {/* MOBILE TOP BAR */}
      <div className="lg:hidden bg-[#061A2C] text-white px-4 py-3 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <img src="/saninnovationlogo.jpeg" alt="San Innovation" className="h-7 rounded bg-white p-0.5" />
          <span className="text-[14px] font-bold">Admin Console</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="p-2 rounded bg-white/10 text-white"
        >
          {mobileNavOpen ? <FaTimes size={14} /> : <FaBars size={14} />}
        </button>
      </div>

      {/* LEFT DEEP NAVY SIDEBAR */}
      <aside
        className={`${
          mobileNavOpen ? "flex" : "hidden"
        } lg:flex w-full lg:w-60 bg-grid-midnight text-white shrink-0 p-4 flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 lg:h-full`}
      >
        <div>
          <div className="hidden lg:flex items-center gap-2.5 pb-4 mb-4 border-b border-white/10">
            <div className="bg-white rounded p-1 shrink-0">
              <img src="/saninnovationlogo.jpeg" alt="San Innovation" className="h-7 w-auto" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-white leading-tight truncate">
                Admin Console
              </p>
              <p className="text-[11px] text-emerald-400 font-medium">MongoDB Connected</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSearchTerm("");
                    setShowBlogForm(false);
                    setMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-[13px] font-semibold rounded-md transition-colors cursor-pointer ${
                    active
                      ? "bg-[#F16336] text-white shadow-xs"
                      : "text-[#CBD5E1] hover:text-white hover:bg-white/8"
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon size={13} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded tabular-nums ${
                      active ? "bg-white/20 text-white" : "bg-white/10 text-[#CBD5E1]"
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 text-[#CBD5E1] hover:text-white bg-white/8 hover:bg-white/12 py-2 rounded-md text-[12.5px] font-semibold transition-colors"
          >
            <FaExternalLinkAlt size={10} /> View Live Website
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-red-300 hover:text-white bg-red-500/15 hover:bg-red-500/30 border border-red-400/20 py-2 rounded-md text-[12.5px] font-semibold transition-colors cursor-pointer"
          >
            <FaSignOutAlt size={12} /> Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN COMPACT WORKSPACE */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto h-full w-full space-y-5">
        {/* TOP KPI OVERVIEW STRIP */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-xs">
            <div className="text-[11.5px] font-medium text-[#64748B]">Enquiry Leads</div>
            <div className="text-xl font-extrabold text-[#0A2E4D] tabular-nums mt-0.5">
              {leads.length}
            </div>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-xs">
            <div className="text-[11.5px] font-medium text-[#64748B]">Verified Revenue (Incl. GST)</div>
            <div className="text-xl font-extrabold text-emerald-600 tabular-nums mt-0.5">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-xs">
            <div className="text-[11.5px] font-medium text-[#64748B]">Services &amp; Pricing Plans</div>
            <div className="text-xl font-extrabold text-[#1463B8] tabular-nums mt-0.5">
              {services.length} / {pricingPlans.length}
            </div>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-xs">
            <div className="text-[11.5px] font-medium text-[#64748B]">Published Blogs</div>
            <div className="text-xl font-extrabold text-[#0A2E4D] tabular-nums mt-0.5">
              {blogs.length}
            </div>
          </div>
        </div>

        {/* SECTION HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0A2E4D] tracking-tight">
              {activeTab === "leads" && "Enquiry Leads Management"}
              {activeTab === "payments" && "Razorpay Payments & GST Ledger"}
              {activeTab === "catalog" && "Services & 18% GST Pricing (MongoDB)"}
              {activeTab === "content" && "FAQs, Team & Testimonials (MongoDB)"}
              {activeTab === "blogs" &&
                (showBlogForm
                  ? editingBlogId
                    ? "Edit Blog Article"
                    : "Write Blog Article"
                  : "Blog Management")}
            </h1>
            <p className="text-[13px] text-[#64748B] mt-0.5">
              {activeTab === "leads" &&
                "Live enquiries from Contact Us and Home consultation forms."}
              {activeTab === "payments" &&
                "All verified Razorpay transactions with itemized Base + 18% GST breakdown."}
              {activeTab === "catalog" &&
                "Edit services and pricing packages stored in MongoDB—changes reflect live across all pages."}
              {activeTab === "content" &&
                "Edit FAQs, client testimonials, and team specialists stored in MongoDB."}
              {activeTab === "blogs" &&
                "Publish SEO articles and rich media posts directly to MongoDB."}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeTab !== "catalog" && (
              <button
                type="button"
                onClick={fetchAllData}
                className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] text-[#0A2E4D] font-semibold text-[12.5px] px-3 py-2 rounded-md cursor-pointer"
              >
                <FaSync size={10} className={loadingData ? "animate-spin" : ""} /> Refresh
              </button>
            )}

            {!showBlogForm && activeTab === "blogs" && (
              <button
                type="button"
                onClick={() => {
                  setEditingBlogId(null);
                  setBlogForm({
                    title: "",
                    slug: "",
                    metaTitle: "",
                    metaDescription: "",
                    excerpt: "",
                    thumbnailUrl: "",
                    content: "",
                  });
                  if (editorRef.current) editorRef.current.innerHTML = "";
                  setShowBlogForm(true);
                }}
                className="inline-flex items-center gap-1.5 bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold text-[12.5px] px-4 py-2 rounded-md cursor-pointer"
              >
                <FaPlus size={10} /> Create New Blog
              </button>
            )}

            {showBlogForm && activeTab === "blogs" && (
              <button
                type="button"
                onClick={() => {
                  setShowBlogForm(false);
                  setBlogError("");
                  setBlogSuccess("");
                  setEditingBlogId(null);
                }}
                className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] text-[#0A2E4D] font-semibold text-[12.5px] px-3.5 py-2 rounded-md cursor-pointer"
              >
                <FaTimes size={10} /> Cancel
              </button>
            )}
          </div>
        </div>

        {fetchError && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] px-4 py-2.5 rounded-md">
            {fetchError}
          </div>
        )}

        {/* TAB 1: LEADS */}
        {activeTab === "leads" && (
          <div className="space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative max-w-md w-full">
                <FaSearch
                  size={12}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                />
                <input
                  type="text"
                  placeholder="Search leads by name, email, phone, or service..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-[#CBD5E1] rounded-md pl-9 pr-4 py-2 text-[13px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["All", ...LEAD_STATUS_OPTIONS].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setLeadStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-md text-[12px] font-semibold border cursor-pointer transition-colors ${
                      leadStatusFilter === st
                        ? "bg-[#0A2E4D] border-[#0A2E4D] text-white"
                        : "bg-white border-[#E2E8F0] text-[#475569] hover:text-[#0A2E4D]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {loadingData ? (
              <div className="py-16 text-center">
                <FaSpinner className="animate-spin text-[#1463B8] text-2xl mx-auto mb-2" />
                <p className="text-[13px] text-[#64748B] font-medium">Loading enquiries from MongoDB...</p>
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 text-center">
                <p className="text-[13.5px] text-[#64748B] font-medium">
                  No enquiry leads found matching your filter.
                </p>
              </div>
            ) : (
              <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[12.5px] border-collapse">
                    <thead>
                      <tr className="bg-[#F7F9FC] text-[#64748B] uppercase tracking-wider text-[10.5px] font-bold border-b border-[#E2E8F0]">
                        <th className="px-4 py-2.5">Customer</th>
                        <th className="px-4 py-2.5">Service</th>
                        <th className="px-4 py-2.5">Budget</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-4 py-2.5">Submitted</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {filteredLeads.map((lead) => (
                        <tr key={lead._id} className="hover:bg-[#F7F9FC]/60 transition-colors">
                          <td className="px-4 py-3">
                            <div className="font-bold text-[#0A2E4D]">{lead.name}</div>
                            <div className="text-[#64748B] text-[11.5px] mt-0.5">
                              {lead.email} · {lead.phone}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#0F172A] font-semibold">
                            {lead.service || "Unspecified"}
                          </td>
                          <td className="px-4 py-3 text-[#475569] font-medium">
                            {lead.budget || "Unspecified"}
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={lead.status || "New"}
                              onChange={(e) =>
                                handleUpdateLeadStatus(lead._id, e.target.value, lead.notes)
                              }
                              className="bg-[#F7F9FC] border border-[#CBD5E1] rounded px-2 py-1 text-[12px] font-semibold text-[#0A2E4D] cursor-pointer"
                            >
                              {LEAD_STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3 text-[#64748B] tabular-nums whitespace-nowrap">
                            {lead.createdAt
                              ? new Date(lead.createdAt).toLocaleString("en-IN")
                              : "Unknown"}
                          </td>
                          <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedLead(lead);
                                setLeadNotesDraft(lead.notes || "");
                              }}
                              className="inline-flex items-center justify-center bg-[#EEF5FC] border border-[#CBD5E1] hover:bg-[#1463B8] hover:text-white text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold transition-colors cursor-pointer"
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead._id)}
                              className="inline-flex items-center justify-center bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                              title="Delete Enquiry"
                            >
                              <FaTrash size={10} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEAD DETAIL MODAL */}
        {selectedLead && (
          <div className="fixed inset-0 bg-[#061A2C]/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl max-w-xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="absolute right-4 top-4 text-[#64748B] hover:text-[#0A2E4D] cursor-pointer"
              >
                <FaTimes size={14} />
              </button>

              <h2 className="text-lg font-bold text-[#0A2E4D]">Enquiry Lead Details</h2>
              <p className="text-[12px] text-[#64748B] mt-0.5">
                Submitted: {new Date(selectedLead.createdAt).toLocaleString("en-IN")}
              </p>

              <div className="my-4 h-px bg-[#E2E8F0]" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13px] mb-4">
                <div>
                  <span className="block text-[#64748B] text-[11px] font-semibold">Name</span>
                  <span className="text-[#0A2E4D] font-bold">{selectedLead.name}</span>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[11px] font-semibold">Email</span>
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="text-[#1463B8] font-semibold hover:underline break-all"
                  >
                    {selectedLead.email}
                  </a>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[11px] font-semibold">Phone</span>
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="text-[#1463B8] font-semibold hover:underline tabular-nums"
                  >
                    {selectedLead.phone}
                  </a>
                </div>
                <div>
                  <span className="block text-[#64748B] text-[11px] font-semibold">Budget</span>
                  <span className="text-[#0A2E4D] font-semibold">
                    {selectedLead.budget || "Unspecified"}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-[#64748B] text-[11px] font-semibold">
                    Service Requested
                  </span>
                  <span className="text-[#0A2E4D] font-bold">
                    {selectedLead.service || "Unspecified"}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <span className="block text-[#64748B] text-[11px] font-semibold mb-1">
                  Message Body
                </span>
                <div className="bg-[#F7F9FC] border border-[#E2E8F0] rounded-md p-3.5 text-[13px] text-[#334155] leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap">
                  {selectedLead.message || "No message body provided."}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-[#0A2E4D] text-[12px] font-semibold mb-1">
                  Coordinator Notes (saved to MongoDB)
                </label>
                <textarea
                  rows={2}
                  value={leadNotesDraft}
                  onChange={(e) => setLeadNotesDraft(e.target.value)}
                  placeholder="Add call notes or follow-up details..."
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0]">
                <div className="flex gap-2">
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="inline-flex items-center gap-1.5 bg-[#0A2E4D] text-white px-3 py-1.5 rounded-md text-[12px] font-semibold"
                  >
                    <FaPhone size={10} /> Call
                  </a>
                  <a
                    href={`https://wa.me/91${String(selectedLead.phone || "").replace(/\D/g, "").slice(-10)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#25D366] text-white px-3 py-1.5 rounded-md text-[12px] font-semibold"
                  >
                    <FaWhatsapp size={12} /> WhatsApp
                  </a>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={savingLead}
                    onClick={() =>
                      handleUpdateLeadStatus(
                        selectedLead._id,
                        selectedLead.status || "New",
                        leadNotesDraft
                      )
                    }
                    className="bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold text-[12.5px] px-4 py-1.5 rounded-md cursor-pointer"
                  >
                    {savingLead ? "Saving..." : "Save Notes"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLead(null)}
                    className="border border-[#CBD5E1] text-[#475569] font-semibold text-[12.5px] px-3.5 py-1.5 rounded-md cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PAYMENTS */}
        {activeTab === "payments" && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-2.5 text-[12.5px]">
                <span className="text-[#64748B]">Base Revenue:</span>{" "}
                <strong className="text-[#0A2E4D] tabular-nums">
                  ₹{totalBaseRevenue.toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-2.5 text-[12.5px]">
                <span className="text-[#64748B]">GST Collected (18%):</span>{" "}
                <strong className="text-[#1463B8] tabular-nums">
                  ₹{totalGstCollected.toLocaleString("en-IN")}
                </strong>
              </div>
              <div className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-2.5 text-[12.5px]">
                <span className="text-[#64748B]">Gross Settled:</span>{" "}
                <strong className="text-emerald-600 tabular-nums">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <div className="relative max-w-md w-full">
              <FaSearch
                size={12}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                type="text"
                placeholder="Search by client, email, purpose, order ID, or payment ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-[#CBD5E1] rounded-md pl-9 pr-4 py-2 text-[13px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
              />
            </div>

            {loadingData ? (
              <div className="py-16 text-center">
                <FaSpinner className="animate-spin text-[#1463B8] text-2xl mx-auto mb-2" />
                <p className="text-[13px] text-[#64748B] font-medium">Loading payment logs...</p>
              </div>
            ) : filteredPayments.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 text-center">
                <p className="text-[13.5px] text-[#64748B] font-medium">
                  No verified Razorpay payments logged yet.
                </p>
              </div>
            ) : (
              <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[12.5px] border-collapse">
                    <thead>
                      <tr className="bg-[#F7F9FC] text-[#64748B] uppercase tracking-wider text-[10.5px] font-bold border-b border-[#E2E8F0]">
                        <th className="px-4 py-2.5">Client</th>
                        <th className="px-4 py-2.5">Purpose</th>
                        <th className="px-4 py-2.5">Base + 18% GST</th>
                        <th className="px-4 py-2.5">Total Paid</th>
                        <th className="px-4 py-2.5">Razorpay IDs</th>
                        <th className="px-4 py-2.5">Date</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {filteredPayments.map((p) => (
                        <tr key={p._id} className="hover:bg-[#F7F9FC]/60 transition-colors">
                          <td className="px-4 py-3">
                            <div className="font-bold text-[#0A2E4D]">{p.name}</div>
                            <div className="text-[#64748B] text-[11.5px] mt-0.5">
                              {p.email} · {p.phone}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#0F172A] font-semibold">{p.purpose}</td>
                          <td className="px-4 py-3 text-[#475569] tabular-nums whitespace-nowrap">
                            ₹{Number(p.baseAmount || 0).toLocaleString("en-IN")} + ₹
                            {Number(p.gstAmount || 0).toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-emerald-600 font-extrabold text-[13.5px] tabular-nums">
                              ₹{Number(p.amount || 0).toLocaleString("en-IN")}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-mono text-[#1463B8] text-[11px]">{p.paymentId}</div>
                            <div className="font-mono text-[#64748B] text-[10.5px]">
                              Order: {p.orderId}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[#64748B] tabular-nums whitespace-nowrap">
                            {p.createdAt ? new Date(p.createdAt).toLocaleString("en-IN") : "Unknown"}
                          </td>
                          <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedPayment(p)}
                              className="inline-flex items-center bg-[#EEF5FC] border border-[#CBD5E1] hover:bg-[#1463B8] hover:text-white text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                            >
                              Receipt
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePayment(p._id)}
                              className="inline-flex items-center bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                              title="Delete Payment Log"
                            >
                              <FaTrash size={10} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PAYMENT RECEIPT MODAL */}
        {selectedPayment && (
          <div className="fixed inset-0 bg-[#061A2C]/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl max-w-md w-full p-6 relative">
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                className="absolute right-4 top-4 text-[#64748B] hover:text-[#0A2E4D] cursor-pointer"
              >
                <FaTimes size={14} />
              </button>

              <h2 className="text-lg font-bold text-[#0A2E4D]">Verified Payment Receipt</h2>
              <p className="text-[12px] text-[#64748B] mt-0.5">
                {selectedPayment.createdAt
                  ? new Date(selectedPayment.createdAt).toLocaleString("en-IN")
                  : "Unknown"}
              </p>

              <div className="my-4 h-px bg-[#E2E8F0]" />

              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Customer</span>
                  <span className="font-bold text-[#0A2E4D]">{selectedPayment.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Email</span>
                  <span className="font-medium text-[#0A2E4D]">{selectedPayment.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Phone</span>
                  <span className="font-medium text-[#0A2E4D] tabular-nums">
                    {selectedPayment.phone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Service / Purpose</span>
                  <span className="font-bold text-[#0A2E4D]">{selectedPayment.purpose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Payment ID</span>
                  <span className="font-mono text-[#1463B8] text-[12px]">
                    {selectedPayment.paymentId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Order ID</span>
                  <span className="font-mono text-[#0A2E4D] text-[12px]">
                    {selectedPayment.orderId}
                  </span>
                </div>
              </div>

              <div className="mt-4 bg-[#FDF8F2] border border-[#E2E8F0] rounded-md p-3.5 space-y-1.5 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#475569]">
                  <span>Base Price</span>
                  <span>₹{Number(selectedPayment.baseAmount || 0).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-[#475569]">
                  <span>GST @ 18%</span>
                  <span>₹{Number(selectedPayment.gstAmount || 0).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#E2E8F0] font-extrabold text-[#0A2E4D] text-[15px]">
                  <span>Total Settled</span>
                  <span className="text-emerald-600">
                    ₹{Number(selectedPayment.amount || 0).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedPayment(null)}
                  className="bg-[#0A2E4D] text-white font-semibold text-[12.5px] px-4 py-2 rounded-md cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES & PRICING CATALOG (MONGODB) */}
        {activeTab === "catalog" && (
          <AdminCatalogManager
            services={services}
            setServices={setServices}
            pricingPlans={pricingPlans}
            setPricingPlans={setPricingPlans}
            onReloadCatalog={fetchAllData}
          />
        )}

        {/* TAB 3B: SITE CONTENT (FAQS, TESTIMONIALS, TEAM) */}
        {activeTab === "content" && (
          <AdminSiteContentManager
            faqs={faqs}
            setFaqs={setFaqs}
            testimonials={testimonials}
            setTestimonials={setTestimonials}
            teamMembers={teamMembers}
            setTeamMembers={setTeamMembers}
          />
        )}

        {/* TAB 4: BLOGS LIST */}
        {activeTab === "blogs" && !showBlogForm && (
          <div className="space-y-3.5">
            <div className="relative max-w-md w-full">
              <FaSearch
                size={12}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                type="text"
                placeholder="Search articles by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-[#CBD5E1] rounded-md pl-9 pr-4 py-2 text-[13px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
              />
            </div>

            {loadingData ? (
              <div className="py-16 text-center">
                <FaSpinner className="animate-spin text-[#1463B8] text-2xl mx-auto mb-2" />
                <p className="text-[13px] text-[#64748B] font-medium">Loading articles...</p>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 text-center">
                <p className="text-[13.5px] text-[#64748B] font-medium">
                  No published blogs found. Click &ldquo;Create New Blog&rdquo; to publish one.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredBlogs.map((blog) => (
                  <div
                    key={blog._id}
                    className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      {blog.thumbnailUrl ? (
                        <img
                          src={blog.thumbnailUrl}
                          alt={blog.title}
                          className="w-full h-36 object-cover border-b border-[#E2E8F0]"
                        />
                      ) : (
                        <div className="w-full h-36 bg-[#F7F9FC] border-b border-[#E2E8F0] flex flex-col items-center justify-center text-[#94A3B8] gap-1.5">
                          <FaImage size={22} />
                          <span className="text-[11px] font-semibold">No Thumbnail</span>
                        </div>
                      )}
                      <div className="p-4">
                        <h3 className="font-bold text-[#0A2E4D] text-[14.5px] line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-[11.5px] text-[#64748B] mt-1">/{blog.slug}</p>
                        <p className="text-[#475569] text-[12.5px] mt-2 line-clamp-2 leading-relaxed">
                          {blog.excerpt || "No excerpt details provided."}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-[#F7F9FC] border-t border-[#E2E8F0] flex items-center justify-between text-[12px] text-[#64748B]">
                      <span>{new Date(blog.createdAt).toLocaleDateString("en-IN")}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditBlog(blog)}
                          className="text-[#1463B8] hover:bg-[#EEF5FC] border border-[#CBD5E1] px-2.5 py-1 rounded text-[11.5px] font-semibold bg-white cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(blog._id)}
                          className="text-red-600 hover:bg-red-50 border border-red-200 px-2.5 py-1 rounded text-[11.5px] font-semibold bg-white cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: BLOG EDITOR FORM */}
        {activeTab === "blogs" && showBlogForm && (
          <form
            onSubmit={handlePublishBlog}
            className="w-full max-w-4xl bg-white border border-[#E2E8F0] shadow-xs rounded-lg p-5 sm:p-6 space-y-4"
          >
            {blogSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[13px] font-semibold rounded-md p-3 flex items-center gap-2">
                <FaCheck /> {blogSuccess}
              </div>
            )}
            {blogError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] rounded-md p-3">
                {blogError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12px] font-semibold text-[#0A2E4D] mb-1">
                  Blog Title *
                </label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={handleTitleChange}
                  placeholder="Enter a compelling title..."
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[13px]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#0A2E4D] mb-1">
                  URL Slug *
                </label>
                <input
                  type="text"
                  required
                  value={blogForm.slug}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, slug: e.target.value.toLowerCase() }))
                  }
                  placeholder="how-to-grow-leads-in-ranchi"
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[13px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12px] font-semibold text-[#0A2E4D] mb-1">
                  SEO Meta Title
                </label>
                <input
                  type="text"
                  value={blogForm.metaTitle}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, metaTitle: e.target.value }))
                  }
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[13px]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#0A2E4D] mb-1">
                  Thumbnail Image (Cloudinary)
                </label>
                <div className="flex items-center gap-2.5">
                  <label className="flex-1 flex items-center justify-between bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[12.5px] text-[#475569] cursor-pointer hover:bg-white">
                    <span className="truncate">
                      {blogForm.thumbnailUrl ? "Change image" : "Select image file..."}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailUpload}
                      className="hidden"
                    />
                    <FaImage className="text-[#64748B]" />
                  </label>
                  {uploadingImage && (
                    <FaSpinner className="animate-spin text-[#1463B8]" size={15} />
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[12px] font-semibold text-[#0A2E4D] mb-1">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  value={blogForm.metaDescription}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, metaDescription: e.target.value }))
                  }
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[13px] resize-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#0A2E4D] mb-1">
                  Post Excerpt / Summary
                </label>
                <textarea
                  rows={2}
                  value={blogForm.excerpt}
                  onChange={(e) =>
                    setBlogForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[13px] resize-none"
                />
              </div>
            </div>

            {/* Editor */}
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                <label className="text-[12px] font-semibold text-[#0A2E4D]">
                  Article Content *
                </label>
                <div className="flex border border-[#CBD5E1] rounded-md overflow-hidden bg-[#F7F9FC]">
                  <button
                    type="button"
                    onClick={() => setEditorMode("rich")}
                    className={`inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      editorMode === "rich" ? "bg-[#0A2E4D] text-white" : "text-[#475569]"
                    }`}
                  >
                    <FaEye size={10} /> Rich Text
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorMode("code")}
                    className={`inline-flex items-center gap-1 px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      editorMode === "code" ? "bg-[#0A2E4D] text-white" : "text-[#475569]"
                    }`}
                  >
                    <FaCode size={10} /> HTML Source
                  </button>
                </div>
              </div>

              {editorMode === "rich" ? (
                <div className="border border-[#CBD5E1] rounded-md bg-white overflow-hidden">
                  <div className="bg-[#F7F9FC] border-b border-[#E2E8F0] p-1.5 flex flex-wrap gap-1">
                    <button
                      type="button"
                      onClick={() => execEditorCommand("bold")}
                      className="p-2 rounded border border-[#E2E8F0] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] cursor-pointer"
                    >
                      <FaBold size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={() => execEditorCommand("italic")}
                      className="p-2 rounded border border-[#E2E8F0] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] cursor-pointer"
                    >
                      <FaItalic size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={() => execEditorCommand("insertUnorderedList")}
                      className="p-2 rounded border border-[#E2E8F0] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] cursor-pointer"
                    >
                      <FaListUl size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={() => execEditorCommand("insertOrderedList")}
                      className="p-2 rounded border border-[#E2E8F0] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] cursor-pointer"
                    >
                      <FaListOl size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={handleLinkInsert}
                      className="p-2 rounded border border-[#E2E8F0] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] cursor-pointer"
                    >
                      <FaLink size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={handleYoutubeEmbed}
                      className="p-2 rounded border border-[#E2E8F0] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] cursor-pointer"
                    >
                      <FaYoutube size={11} />
                    </button>
                  </div>
                  <div
                    ref={editorRef}
                    contentEditable
                    onInput={() => {
                      if (editorRef.current) {
                        setBlogForm((prev) => ({
                          ...prev,
                          content: editorRef.current.innerHTML,
                        }));
                      }
                    }}
                    placeholder="Write article details here..."
                    className="min-h-60 max-h-88 overflow-y-auto px-4 py-3 text-[13.5px] leading-relaxed text-[#0F172A] outline-none article-editor-content"
                  />
                </div>
              ) : (
                <textarea
                  rows={10}
                  value={blogForm.content}
                  onChange={(e) => setBlogForm((prev) => ({ ...prev, content: e.target.value }))}
                  className="w-full bg-[#061A2C] text-gray-100 font-mono text-[12.5px] px-4 py-3 rounded-md outline-none min-h-60"
                />
              )}
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="submit"
                disabled={blogSubmitting}
                className="bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold text-[13.5px] px-6 py-2.5 rounded-md cursor-pointer disabled:opacity-50 flex items-center gap-2"
              >
                {blogSubmitting && <FaSpinner className="animate-spin text-sm" />}
                {editingBlogId ? "Update Article" : "Publish Article"}
              </button>
            </div>
          </form>
        )}
      </main>

      <style jsx global>{`
        .article-editor-content:empty::before {
          content: attr(placeholder);
          color: #94a3b8;
          pointer-events: none;
        }
        .article-editor-content p {
          margin-bottom: 0.75rem;
        }
        .article-editor-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .article-editor-content ol {
          list-style-type: decimal;
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .article-editor-content a {
          color: #1463b8;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}

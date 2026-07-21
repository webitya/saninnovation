"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaUser,
  FaSignOutAlt,
  FaEnvelope,
  FaPhone,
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
  FaGlobe,
} from "react-icons/fa";

export default function AdminDashboard() {
  const [authStatus, setAuthStatus] = useState("loading"); // loading, verified
  const [activeTab, setActiveTab] = useState("leads"); // leads, payments, blogs

  // Data States
  const [leads, setLeads] = useState([]);
  const [payments, setPayments] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // Filter/Search States
  const [searchTerm, setSearchTerm] = useState("");

  // Detailed Modal States
  const [selectedLead, setSelectedLead] = useState(null);

  // Blog Form States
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
  const [editorMode, setEditorMode] = useState("rich"); // rich, code
  const [uploadingImage, setUploadingImage] = useState(false);
  const [blogSubmitting, setBlogSubmitting] = useState(false);
  const [blogSuccess, setBlogSuccess] = useState("");
  const [blogError, setBlogError] = useState("");

  const editorRef = useRef(null);

  // 1. Verify Session On Mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/check-auth");
        const data = await res.json();
        if (res.ok && data.authenticated) {
          setAuthStatus("verified");
        } else {
          window.location.href = "/admin-login";
        }
      } catch (err) {
        console.error(err);
        window.location.href = "/admin-login";
      }
    };
    checkAuth();
  }, []);

  // 2. Fetch Data Based on Active Tab
  useEffect(() => {
    if (authStatus !== "verified") return;
    
    const fetchData = async () => {
      setLoadingData(true);
      try {
        if (activeTab === "leads") {
          const res = await fetch("/api/admin/leads");
          const data = await res.json();
          if (res.ok) setLeads(data.leads || []);
        } else if (activeTab === "payments") {
          const res = await fetch("/api/admin/payments");
          const data = await res.json();
          if (res.ok) setPayments(data.payments || []);
        } else if (activeTab === "blogs") {
          const res = await fetch("/api/admin/blogs");
          const data = await res.json();
          if (res.ok) setBlogs(data.blogs || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, [authStatus, activeTab]);

  // 3. Logout handler
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (res.ok) {
        window.location.href = "/admin-login";
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // 4. Delete Lead handler
  const handleDeleteLead = async (id) => {
    if (!confirm("Are you sure you want to delete this enquiry lead permanently?")) return;

    try {
      const res = await fetch("/api/admin/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((lead) => lead._id !== id));
        if (selectedLead && selectedLead._id === id) {
          setSelectedLead(null);
        }
      } else {
        alert("Failed to delete lead from server.");
      }
    } catch (err) {
      console.error(err);
      alert("Error processing delete request.");
    }
  };

  // 5. Slugify helper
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

  // 6. Thumbnail uploader to Cloudinary
  const handleThumbnailUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    setBlogError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setBlogForm((prev) => ({ ...prev, thumbnailUrl: data.url }));
      } else {
        setBlogError(data.error || "Failed to upload image. Verify Cloudinary configuration.");
      }
    } catch (err) {
      console.error(err);
      setBlogError("Network error occurred during image upload.");
    } finally {
      setUploadingImage(false);
    }
  };

  // 7. Rich Editor formatting execution
  const execEditorCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setBlogForm((prev) => ({ ...prev, content: editorRef.current.innerHTML }));
    }
  };

  const handleLinkInsert = () => {
    const url = prompt("Enter hyperlink URL:");
    if (url) {
      execEditorCommand("createLink", url);
    }
  };

  const handleYoutubeEmbed = () => {
    const url = prompt("Enter YouTube video link (watch link, share link, or iframe tag):");
    if (!url) return;

    // Parse youtube video id
    let videoId = "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);

    if (match && match[2].length === 11) {
      videoId = match[2];
    } else {
      alert("Could not extract a valid 11-digit YouTube video ID. Verify the URL.");
      return;
    }

    const iframeHtml = `<div class="relative pb-[56.25%] h-0 my-5 rounded-sm overflow-hidden border border-gray-200 shadow-sm" contenteditable="false">
      <iframe class="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div><p></p>`;

    execEditorCommand("insertHTML", iframeHtml);
  };

  const handleEditorInput = () => {
    if (editorRef.current) {
      setBlogForm((prev) => ({ ...prev, content: editorRef.current.innerHTML }));
    }
  };

  // Handle code view modifications
  const handleCodeChange = (e) => {
    const codeVal = e.target.value;
    setBlogForm((prev) => ({ ...prev, content: codeVal }));
  };

  // Synchronise rich text editable editor when toggling back from code editor
  useEffect(() => {
    if (editorMode === "rich" && editorRef.current && editorRef.current.innerHTML !== blogForm.content) {
      editorRef.current.innerHTML = blogForm.content;
    }
  }, [editorMode, blogForm.content]);

  // 8. Publish / Edit Blog handler
  const handlePublishBlog = async (e) => {
    e.preventDefault();
    setBlogError("");
    setBlogSuccess("");
    setBlogSubmitting(true);

    const isEdit = !!editingBlogId;
    const url = "/api/admin/blogs";
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit ? { ...blogForm, id: editingBlogId } : blogForm;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setBlogSuccess(isEdit ? "Blog article updated successfully!" : "Blog article published successfully!");
        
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

        // Reset form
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
        }, 1500);
      } else {
        setBlogError(data.error || `Failed to ${isEdit ? "update" : "publish"} blog article.`);
      }
    } catch (err) {
      console.error(err);
      setBlogError(`Network error occurred during ${isEdit ? "update" : "publication"}.`);
    } finally {
      setBlogSubmitting(false);
    }
  };

  // 8.1 Edit Blog Init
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
      if (editorRef.current) {
        editorRef.current.innerHTML = blog.content;
      }
    }, 100);
  };

  // 8.2 Delete Blog Handler
  const handleDeleteBlog = async (id) => {
    if (!confirm("Are you sure you want to delete this blog article permanently?")) return;

    try {
      const res = await fetch("/api/admin/blogs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete blog article.");
      }
    } catch (err) {
      console.error(err);
      alert("Error processing delete request.");
    }
  };

  // 9. Filtering logic
  const filteredLeads = leads.filter(
    (l) =>
      l.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.service?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPayments = payments.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.paymentId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBlogs = blogs.filter((b) =>
    b.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (authStatus === "loading") {
    return (
      <div className="w-full min-h-[90vh] bg-[#fafafa] flex flex-col items-center justify-center">
        <FaSpinner className="animate-spin text-blue-600 text-5xl mb-4" />
        <p className="text-gray-500 font-bold text-sm tracking-wide">Validating session credentials...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-[#fafafa] flex flex-col lg:flex-row text-gray-900 overflow-hidden">
      
      {/* ── SIDEBAR NAVIGATION ── */}
      <aside className="w-full lg:w-56 bg-white border-r border-gray-200 shrink-0 p-4 flex flex-col justify-between shadow-sm h-full overflow-y-auto">
        <div>
          {/* Header */}
          <div className="pb-4 mb-4 border-b border-gray-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
              <FaUser size={13} className="text-blue-600" />
            </div>
            <div>
              <p className="text-[12px] font-bold text-gray-900 leading-tight">Admin Console</p>
              <p className="text-[10px] text-gray-400 font-medium">Session Status: Active</p>
            </div>
          </div>

          {/* Menu Options */}
          <nav className="space-y-1.5">
            <button
              onClick={() => {
                setActiveTab("leads");
                setSearchTerm("");
                setShowBlogForm(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-bold rounded-sm border transition-all cursor-pointer ${
                activeTab === "leads"
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "bg-white border-transparent text-gray-600 hover:text-black hover:bg-gray-50"
              }`}
            >
              <FaEnvelope size={13} />
              Enquiry Leads
            </button>

            <button
              onClick={() => {
                setActiveTab("payments");
                setSearchTerm("");
                setShowBlogForm(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-bold rounded-sm border transition-all cursor-pointer ${
                activeTab === "payments"
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "bg-white border-transparent text-gray-600 hover:text-black hover:bg-gray-50"
              }`}
            >
              <FaMoneyBillWave size={13} />
              Payments
            </button>

            <button
              onClick={() => {
                setActiveTab("blogs");
                setSearchTerm("");
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-bold rounded-sm border transition-all cursor-pointer ${
                activeTab === "blogs"
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "bg-white border-transparent text-gray-600 hover:text-black hover:bg-gray-50"
              }`}
            >
              <FaBlog size={13} />
              Blogs
            </button>
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 mt-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-200/50 py-2 rounded-sm text-xs font-bold transition cursor-pointer shadow-sm"
          >
            <FaSignOutAlt size={12} /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT VIEWPORT ── */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto h-full w-full">
        
        {/* VIEW HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-200/60">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight capitalize font-bold">
              {showBlogForm ? (editingBlogId ? "Edit Blog Article" : "Write Blog Article") : `${activeTab} Management`}
            </h1>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed max-w-xl">
              {activeTab === "leads" && "Read incoming business leads, client goals, and monthly package requests."}
              {activeTab === "payments" && "Audit completed digital campaign settlements logged securely via Razorpay API."}
              {activeTab === "blogs" && "Publish search-engine optimised content and rich articles directly to the database."}
            </p>
          </div>

          {/* Action strip */}
          {!showBlogForm && activeTab === "blogs" && (
            <button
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
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-sm shadow-sm transition cursor-pointer"
            >
              <FaPlus size={11} /> Create New Blog
            </button>
          )}

          {showBlogForm && (
            <button
              onClick={() => {
                setShowBlogForm(false);
                setBlogError("");
                setBlogSuccess("");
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
              }}
              className="inline-flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-bold text-xs px-4 py-2.5 rounded-sm shadow-sm transition cursor-pointer"
            >
              <FaTimes size={11} /> Cancel
            </button>
          )}
        </div>

        {/* ── LEADS VIEW ── */}
        {activeTab === "leads" && (
          <div className="space-y-4">
            
            {/* Search Filter */}
            <div className="relative max-w-md w-full">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <FaSearch size={12} />
              </span>
              <input
                type="text"
                placeholder="Search leads by name, email, or service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-sm pl-9 pr-4 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all shadow-sm"
              />
            </div>

            {/* List */}
            {loadingData ? (
              <div className="py-20 text-center">
                <FaSpinner className="animate-spin text-blue-600 text-3xl mx-auto mb-2" />
                <p className="text-xs text-gray-500 font-semibold">Retrieving database records...</p>
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-sm p-8 text-center shadow-sm">
                <p className="text-xs text-gray-500 font-bold">No leads found matching query.</p>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] font-bold border-b border-gray-200">
                        <th className="px-5 py-3">Customer</th>
                        <th className="px-5 py-3">Service</th>
                        <th className="px-5 py-3">Monthly Budget</th>
                        <th className="px-5 py-3">Submitted At</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {filteredLeads.map((lead) => (
                        <tr key={lead._id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="font-bold text-gray-900">{lead.name}</div>
                            <div className="text-gray-400 text-[11px] font-normal mt-0.5">{lead.email} · {lead.phone}</div>
                          </td>
                          <td className="px-5 py-4 text-gray-800 font-semibold">{lead.service || "Unspecified"}</td>
                          <td className="px-5 py-4">
                            <span className="text-gray-900 font-bold">{lead.budget || "Unspecified"}</span>
                          </td>
                          <td className="px-5 py-4 text-gray-500">
                            {lead.createdAt ? new Date(lead.createdAt).toLocaleString("en-IN") : "Unknown"}
                          </td>
                          <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                            <button
                              onClick={() => setSelectedLead(lead)}
                              className="inline-flex items-center justify-center bg-blue-50 border border-blue-100 hover:bg-blue-100 text-blue-600 px-3 py-1.5 rounded-sm text-[11px] font-bold shadow-sm transition cursor-pointer"
                            >
                              Read Message
                            </button>
                            <button
                              onClick={() => handleDeleteLead(lead._id)}
                              className="inline-flex items-center justify-center bg-red-50 border border-red-100 hover:bg-red-100 text-red-600 p-2 rounded-sm shadow-sm transition cursor-pointer"
                              title="Delete Enquiry"
                            >
                              <FaTrash size={11} />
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

        {/* ── LEADS DETAILED MODAL ── */}
        {selectedLead && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white border border-gray-200 rounded-sm shadow-xl max-w-xl w-full p-6 relative">
              <button
                onClick={() => setSelectedLead(null)}
                className="absolute right-4 top-4 text-gray-400 hover:text-black cursor-pointer"
              >
                <FaTimes size={14} />
              </button>

              <h2 className="text-lg font-bold text-gray-900 mb-1">Enquiry Lead details</h2>
              <p className="text-[10px] text-gray-400 font-medium">Submitted: {new Date(selectedLead.createdAt).toLocaleString("en-IN")}</p>
              
              <div className="my-4 h-px bg-gray-100" />
              
              <div className="grid grid-cols-2 gap-4 text-xs mb-5">
                <div>
                  <span className="block text-gray-400 uppercase tracking-wider font-bold text-[9px] mb-0.5">Name</span>
                  <span className="text-gray-900 font-bold">{selectedLead.name}</span>
                </div>
                <div>
                  <span className="block text-gray-400 uppercase tracking-wider font-bold text-[9px] mb-0.5">Email</span>
                  <a href={`mailto:${selectedLead.email}`} className="text-blue-600 font-bold hover:underline">{selectedLead.email}</a>
                </div>
                <div>
                  <span className="block text-gray-400 uppercase tracking-wider font-bold text-[9px] mb-0.5">Phone</span>
                  <a href={`tel:${selectedLead.phone}`} className="text-blue-600 font-bold hover:underline">{selectedLead.phone}</a>
                </div>
                <div>
                  <span className="block text-gray-400 uppercase tracking-wider font-bold text-[9px] mb-0.5">Budget</span>
                  <span className="text-gray-900 font-bold">{selectedLead.budget || "Unspecified"}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-gray-400 uppercase tracking-wider font-bold text-[9px] mb-0.5">Service Requested</span>
                  <span className="text-gray-900 font-bold">{selectedLead.service || "Unspecified"}</span>
                </div>
              </div>

              <div>
                <span className="block text-gray-400 uppercase tracking-wider font-bold text-[9px] mb-1">Message Body</span>
                <div className="bg-gray-50 border border-gray-200 rounded-sm p-4 text-xs text-gray-800 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
                  {selectedLead.message || "No message body provided."}
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedLead(null)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs px-4 py-2 rounded-sm shadow-sm cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── PAYMENTS VIEW ── */}
        {activeTab === "payments" && (
          <div className="space-y-4">
            
            {/* Search Filter */}
            <div className="relative max-w-md w-full">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <FaSearch size={12} />
              </span>
              <input
                type="text"
                placeholder="Search transactions by client, email, or payment ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-sm pl-9 pr-4 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all shadow-sm"
              />
            </div>

            {/* List */}
            {loadingData ? (
              <div className="py-20 text-center">
                <FaSpinner className="animate-spin text-blue-600 text-3xl mx-auto mb-2" />
                <p className="text-xs text-gray-500 font-semibold">Retrieving transaction logs...</p>
              </div>
            ) : filteredPayments.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-sm p-8 text-center shadow-sm">
                <p className="text-xs text-gray-500 font-bold">No verified payments logged.</p>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] font-bold border-b border-gray-200">
                        <th className="px-5 py-3">Client</th>
                        <th className="px-5 py-3">Purpose</th>
                        <th className="px-5 py-3">Amount</th>
                        <th className="px-5 py-3">Payment ID</th>
                        <th className="px-5 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {filteredPayments.map((p) => (
                        <tr key={p._id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="font-bold text-gray-900">{p.name}</div>
                            <div className="text-gray-400 text-[11px] font-normal mt-0.5">{p.email} · {p.phone}</div>
                          </td>
                          <td className="px-5 py-4 text-gray-800 font-semibold">{p.purpose}</td>
                          <td className="px-5 py-4">
                            <span className="text-emerald-600 font-extrabold text-sm">₹{p.amount?.toLocaleString("en-IN")}.00</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="font-mono text-blue-600 text-[11px]">{p.paymentId}</div>
                            <div className="font-mono text-gray-400 text-[10px] mt-0.5">Order: {p.orderId}</div>
                          </td>
                          <td className="px-5 py-4 text-gray-500">
                            {p.createdAt ? new Date(p.createdAt).toLocaleString("en-IN") : "Unknown"}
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

        {/* ── BLOGS VIEW ── */}
        {activeTab === "blogs" && !showBlogForm && (
          <div className="space-y-4">
            
            {/* Search Filter */}
            <div className="relative max-w-md w-full">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <FaSearch size={12} />
              </span>
              <input
                type="text"
                placeholder="Search dynamic articles by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-sm pl-9 pr-4 py-2 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all shadow-sm"
              />
            </div>

            {/* List */}
            {loadingData ? (
              <div className="py-20 text-center">
                <FaSpinner className="animate-spin text-blue-600 text-3xl mx-auto mb-2" />
                <p className="text-xs text-gray-500 font-semibold">Retrieving published articles...</p>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-sm p-8 text-center shadow-sm">
                <p className="text-xs text-gray-500 font-bold">No published blogs found. Click "Create New Blog" to write your first article.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredBlogs.map((blog) => (
                  <div key={blog._id} className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      {/* Thumbnail Preview */}
                      {blog.thumbnailUrl ? (
                        <img
                          src={blog.thumbnailUrl}
                          alt={blog.title}
                          className="w-full h-36 object-cover border-b border-gray-100"
                        />
                      ) : (
                        <div className="w-full h-36 bg-gray-50 border-b border-gray-100 flex flex-col items-center justify-center text-gray-400 gap-1.5">
                          <FaImage size={24} />
                          <span className="text-[10px] font-bold uppercase tracking-wider">No Thumbnail Image</span>
                        </div>
                      )}
                      <div className="p-4">
                        <h3 className="font-bold text-gray-900 text-sm line-clamp-2">{blog.title}</h3>
                        <p className="text-[10px] text-gray-400 font-semibold mt-1">Slug: /{blog.slug}</p>
                        <p className="text-gray-500 text-[11px] mt-2 line-clamp-3 leading-relaxed">{blog.excerpt || "No excerpt details provided."}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                      <span>{new Date(blog.createdAt).toLocaleDateString("en-IN")}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditBlog(blog)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 border border-blue-200/50 px-2 py-1 rounded-sm text-[10px] font-bold tracking-wide transition-all cursor-pointer shadow-sm bg-white"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(blog._id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200/50 px-2 py-1 rounded-sm text-[10px] font-bold tracking-wide transition-all cursor-pointer shadow-sm bg-white"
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

        {/* ── CREATE BLOG FORM (WITH WYSIWYG RICH TEXT EDITOR) ── */}
        {activeTab === "blogs" && showBlogForm && (
          <form onSubmit={handlePublishBlog} className="w-full max-w-4xl bg-white border border-gray-200 shadow-md rounded-sm p-6 space-y-5">
            
            {/* Status Notifications */}
            {blogSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-sm p-3.5 flex items-center gap-2">
                <FaCheck /> {blogSuccess}
              </div>
            )}
            {blogError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-sm p-3.5">
                {blogError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Blog Title */}
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Blog Title *
                </label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={handleTitleChange}
                  placeholder="Enter a compelling title..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all"
                />
              </div>

              {/* URL Slug */}
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                  URL Slug * (Unique)
                </label>
                <input
                  type="text"
                  required
                  value={blogForm.slug}
                  onChange={(e) => setBlogForm((prev) => ({ ...prev, slug: e.target.value.toLowerCase() }))}
                  placeholder="how-to-grow-leads-in-ranchi"
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Meta Title (SEO) */}
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                  SEO Meta Title
                </label>
                <input
                  type="text"
                  value={blogForm.metaTitle}
                  onChange={(e) => setBlogForm((prev) => ({ ...prev, metaTitle: e.target.value }))}
                  placeholder="Meta title for Google search listings"
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all"
                />
              </div>

              {/* Cloudinary Thumbnail Upload */}
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Thumbnail Image (Upload to Cloudinary)
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex-1 flex items-center justify-between bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-500 cursor-pointer hover:bg-gray-100 transition-all">
                    <span className="truncate">{blogForm.thumbnailUrl ? "Change uploaded image" : "Select image file..."}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailUpload}
                      className="hidden"
                    />
                    <FaImage className="text-gray-400" />
                  </label>
                  {uploadingImage && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold shrink-0">
                      <FaSpinner className="animate-spin text-blue-600" /> Uploading...
                    </div>
                  )}
                </div>
                {/* Uploaded Thumbnail Preview */}
                {blogForm.thumbnailUrl && (
                  <div className="mt-2.5 flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-sm p-2 max-w-sm">
                    <img
                      src={blogForm.thumbnailUrl}
                      alt="Thumbnail Preview"
                      className="w-12 h-12 object-cover rounded-sm border border-gray-100"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] text-emerald-600 font-bold">Successfully Uploaded</p>
                      <p className="text-[9px] text-gray-400 truncate mt-0.5">{blogForm.thumbnailUrl}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Meta Description (SEO) */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                SEO Meta Description (Under 160 characters)
              </label>
              <textarea
                rows={2}
                value={blogForm.metaDescription}
                onChange={(e) => setBlogForm((prev) => ({ ...prev, metaDescription: e.target.value }))}
                placeholder="Brief summary shown in search engine result snippet descriptions..."
                className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all resize-none"
              />
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                Post Excerpt / Summary
              </label>
              <textarea
                rows={2}
                value={blogForm.excerpt}
                onChange={(e) => setBlogForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                placeholder="A short introductory paragraph shown in card preview lists..."
                className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-xs text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all resize-none"
              />
            </div>

            {/* ── WYSIWYG EDITOR TOOLBAR & CONTAINER ── */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4 border-b border-gray-200 pb-2">
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider">
                  Article Content *
                </label>
                
                {/* Editor Mode Toggles */}
                <div className="flex border border-gray-250 rounded-sm overflow-hidden bg-gray-50 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setEditorMode("rich")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      editorMode === "rich"
                        ? "bg-blue-600 text-white"
                        : "text-gray-500 hover:text-black hover:bg-gray-100"
                    }`}
                  >
                    <FaEye size={10} /> Rich Text
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorMode("code")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      editorMode === "code"
                        ? "bg-blue-600 text-white"
                        : "text-gray-500 hover:text-black hover:bg-gray-100"
                    }`}
                  >
                    <FaCode size={10} /> HTML Source
                  </button>
                </div>
              </div>

              {/* EDITOR WINDOW */}
              {editorMode === "rich" ? (
                <div className="border border-gray-250 rounded-sm bg-white shadow-sm overflow-hidden flex flex-col">
                  {/* Toolbars */}
                  <div className="bg-gray-50 border-b border-gray-200 p-2 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => execEditorCommand("bold")}
                      className="p-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition cursor-pointer"
                      title="Bold"
                    >
                      <FaBold size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={() => execEditorCommand("italic")}
                      className="p-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition cursor-pointer"
                      title="Italic"
                    >
                      <FaItalic size={11} />
                    </button>
                    <div className="w-px bg-gray-250 mx-1 self-stretch" />
                    <button
                      type="button"
                      onClick={() => execEditorCommand("insertUnorderedList")}
                      className="p-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition cursor-pointer"
                      title="Bullet List"
                    >
                      <FaListUl size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={() => execEditorCommand("insertOrderedList")}
                      className="p-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition cursor-pointer"
                      title="Numbered List"
                    >
                      <FaListOl size={11} />
                    </button>
                    <div className="w-px bg-gray-250 mx-1 self-stretch" />
                    <button
                      type="button"
                      onClick={handleLinkInsert}
                      className="p-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition cursor-pointer"
                      title="Insert Hyperlink"
                    >
                      <FaLink size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={handleYoutubeEmbed}
                      className="p-2 rounded-sm border border-gray-200 bg-white hover:bg-gray-100 text-gray-700 transition cursor-pointer"
                      title="Embed YouTube Video"
                    >
                      <FaYoutube size={11} />
                    </button>
                  </div>

                  {/* contentEditable Div */}
                  <div
                    ref={editorRef}
                    contentEditable
                    onInput={handleEditorInput}
                    placeholder="Write article details here..."
                    className="min-h-72 max-h-96 overflow-y-auto px-4 py-3 text-xs leading-relaxed text-gray-800 outline-none focus:ring-1 focus:ring-blue-600/10 article-editor-content"
                  />
                </div>
              ) : (
                <div className="border border-gray-250 rounded-sm bg-white shadow-sm overflow-hidden flex flex-col">
                  {/* HTML raw editor */}
                  <textarea
                    rows={12}
                    value={blogForm.content}
                    onChange={handleCodeChange}
                    placeholder="<p>Write raw HTML code elements here...</p>"
                    className="w-full bg-gray-900 text-gray-100 font-mono text-xs px-4 py-3 outline-none focus:ring-1 focus:ring-blue-600/30 min-h-72"
                  />
                </div>
              )}
            </div>

            {/* Submission triggers */}
            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                disabled={blogSubmitting}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-sm shadow-sm transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {blogSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-sm" /> {editingBlogId ? "Updating..." : "Publishing..."}
                  </>
                ) : (
                  editingBlogId ? "Update Article" : "Publish Article"
                )}
              </button>
            </div>
            
          </form>
        )}

      </main>

      {/* Inject styling rules for placeholder inside contentEditable */}
      <style jsx global>{`
        .article-editor-content:empty::before {
          content: attr(placeholder);
          color: #9ca3af;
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
          color: #2563eb;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}

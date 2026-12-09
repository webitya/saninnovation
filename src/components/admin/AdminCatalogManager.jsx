"use client";

import { useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSpinner,
  FaSync,
  FaCheckCircle,
  FaEye,
} from "react-icons/fa";
import { AdminCatalogSkeleton } from "@/components/admin/AdminSkeletons";

const CATEGORY_LABELS = {
  "seo-annual": "SEO 1-Year Packages",
  "seo-monthly": "SEO Monthly Retainers",
  ppc: "Google Ads & PPC",
  ugc: "UGC Video Services",
};

function slugifyCategory(val) {
  return String(val || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const ICON_OPTIONS = [
  { value: "search", label: "Search / SEO" },
  { value: "desktop", label: "Website / Desktop" },
  { value: "bullseye", label: "Target / PPC" },
  { value: "video", label: "Video / UGC" },
  { value: "share", label: "Social Media" },
  { value: "brain", label: "AI / GEO" },
];

export default function AdminCatalogManager({
  services,
  setServices,
  pricingPlans,
  setPricingPlans,
  onReloadCatalog,
  loading = false,
}) {
  const [subTab, setSubTab] = useState("plans"); // plans | services
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  // Dynamic category registry built from core categories, MongoDB services, and existing plans
  const categoryMap = new Map(Object.entries(CATEGORY_LABELS));
  services.forEach((s) => {
    const key = slugifyCategory(s.slug || s.title);
    if (key && !categoryMap.has(key)) {
      categoryMap.set(key, s.title);
    }
  });
  pricingPlans.forEach((p) => {
    if (p.category && !categoryMap.has(p.category)) {
      categoryMap.set(p.category, p.categoryLabel || p.category);
    }
  });
  const dynamicCategories = Array.from(categoryMap.entries()).map(([id, label]) => ({
    id,
    label,
  }));

  // Plan Modal State
  const [editingPlan, setEditingPlan] = useState(null); // null | object
  const [planForm, setPlanForm] = useState({
    category: "seo-annual",
    customCategoryLabel: "",
    serviceId: "",
    name: "",
    subtitle: "",
    ideal: "",
    basePrice: "",
    gstRate: "18",
    billingLabel: "1-Year Package",
    recommended: false,
    badgeText: "",
    purposeParam: "",
    featuresText: "",
    order: "1",
    active: true,
  });

  // Service Modal State
  const [editingService, setEditingService] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    title: "",
    slug: "",
    shortDesc: "",
    description: "",
    startingBasePrice: "",
    gstRate: "18",
    billingNote: "",
    href: "/services/seo-services",
    iconKey: "search",
    pointsText: "",
    showOnHome: true,
    showOnServicesHub: true,
    order: "1",
    active: true,
  });

  const openNewPlan = () => {
    const defaultCategory = categoryFilter !== "all" ? categoryFilter : "seo-annual";
    setEditingPlan({ _id: null });
    setPlanForm({
      category: defaultCategory,
      customCategoryLabel: "",
      serviceId: "",
      name: "",
      subtitle: "",
      ideal: "",
      basePrice: "24000",
      gstRate: "18",
      billingLabel: "1-Year Package",
      recommended: false,
      badgeText: "",
      purposeParam: "",
      featuresText: "",
      order: String(pricingPlans.length + 1),
      active: true,
    });
  };

  const openEditPlan = (plan) => {
    const existingCat = plan.category || "seo-annual";
    setEditingPlan(plan);
    setPlanForm({
      category: existingCat,
      customCategoryLabel: plan.categoryLabel || "",
      serviceId: plan.serviceId || "",
      name: plan.name || "",
      subtitle: plan.subtitle || "",
      ideal: plan.ideal || "",
      basePrice: String(plan.basePrice ?? ""),
      gstRate: String(plan.gstRate ?? 18),
      billingLabel: plan.billingLabel || "",
      recommended: Boolean(plan.recommended),
      badgeText: plan.badgeText || "",
      purposeParam: plan.purposeParam || plan.name || "",
      featuresText: Array.isArray(plan.features) ? plan.features.join("\n") : "",
      order: String(plan.order ?? 1),
      active: plan.active !== false,
    });
  };

  const handleSavePlan = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback("");
    const isEdit = Boolean(editingPlan?._id);
    const isCustomCat = planForm.category === "__custom__";
    const resolvedCategory = isCustomCat
      ? slugifyCategory(planForm.customCategoryLabel) || "custom-plan"
      : planForm.category;
    const resolvedCategoryLabel = isCustomCat
      ? planForm.customCategoryLabel.trim()
      : categoryMap.get(planForm.category) || planForm.category;

    const payload = {
      ...(isEdit ? { id: editingPlan._id } : {}),
      category: resolvedCategory,
      categoryLabel: resolvedCategoryLabel,
      serviceId: planForm.serviceId || "",
      name: planForm.name,
      subtitle: planForm.subtitle,
      ideal: planForm.ideal,
      basePrice: Number(planForm.basePrice),
      gstRate: Number(planForm.gstRate),
      billingLabel: planForm.billingLabel,
      recommended: planForm.recommended,
      badgeText: planForm.badgeText,
      purposeParam: planForm.purposeParam || planForm.name,
      features: planForm.featuresText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      order: Number(planForm.order) || 1,
      active: planForm.active,
    };

    try {
      const res = await fetch("/api/admin/pricing", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save pricing plan");

      if (isEdit) {
        setPricingPlans((prev) =>
          prev.map((p) => (p._id === editingPlan._id ? data.plan : p))
        );
      } else {
        setPricingPlans((prev) => [...prev, data.plan]);
      }
      setEditingPlan(null);
      setFeedback(`Saved "${data.plan.name}".`);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePlan = async (plan) => {
    if (!confirm(`Delete "${plan.name}"?`)) return;
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: plan._id }),
      });
      if (res.ok) {
        setPricingPlans((prev) => prev.filter((p) => p._id !== plan._id));
        setFeedback(`Deleted "${plan.name}".`);
      } else {
        alert("Failed to delete plan.");
      }
    } catch {
      alert("Network error deleting plan.");
    }
  };

  const openNewService = () => {
    setEditingService({ _id: null });
    setServiceForm({
      title: "",
      slug: "",
      shortDesc: "",
      description: "",
      startingBasePrice: "15000",
      gstRate: "18",
      billingNote: "18% GST extra",
      href: "/services",
      iconKey: "search",
      pointsText: "",
      showOnHome: true,
      showOnServicesHub: true,
      order: String(services.length + 1),
      active: true,
    });
  };

  const openEditService = (svc) => {
    setEditingService(svc);
    setServiceForm({
      title: svc.title || "",
      slug: svc.slug || "",
      shortDesc: svc.shortDesc || "",
      description: svc.description || "",
      startingBasePrice: String(svc.startingBasePrice ?? ""),
      gstRate: String(svc.gstRate ?? 18),
      billingNote: svc.billingNote || "",
      href: svc.href || "/services",
      iconKey: svc.iconKey || "search",
      pointsText: Array.isArray(svc.points) ? svc.points.join("\n") : "",
      showOnHome: svc.showOnHome !== false,
      showOnServicesHub: svc.showOnServicesHub !== false,
      order: String(svc.order ?? 1),
      active: svc.active !== false,
    });
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback("");
    const isEdit = Boolean(editingService?._id);
    const payload = {
      ...(isEdit ? { id: editingService._id } : {}),
      title: serviceForm.title,
      slug: serviceForm.slug,
      shortDesc: serviceForm.shortDesc,
      description: serviceForm.description || serviceForm.shortDesc,
      startingBasePrice: Number(serviceForm.startingBasePrice),
      gstRate: Number(serviceForm.gstRate),
      billingNote: serviceForm.billingNote,
      href: serviceForm.href,
      iconKey: serviceForm.iconKey,
      points: serviceForm.pointsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      showOnHome: serviceForm.showOnHome,
      showOnServicesHub: serviceForm.showOnServicesHub,
      order: Number(serviceForm.order) || 1,
      active: serviceForm.active,
    };

    try {
      const res = await fetch("/api/admin/services", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save service");

      if (isEdit) {
        setServices((prev) =>
          prev.map((s) => (s._id === editingService._id ? data.service : s))
        );
      } else {
        setServices((prev) => [...prev, data.service]);
      }
      setEditingService(null);
      setFeedback(`Saved "${data.service.title}".`);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteService = async (svc) => {
    if (!confirm(`Delete "${svc.title}"?`)) return;
    try {
      const res = await fetch("/api/admin/services", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: svc._id }),
      });
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s._id !== svc._id));
        setFeedback(`Deleted service "${svc.title}".`);
      } else {
        alert("Failed to delete service.");
      }
    } catch {
      alert("Network error deleting service.");
    }
  };

  const resolvePlanHref = (plan) => {
    if (plan.serviceId) {
      const linked = services.find((s) => s._id === plan.serviceId);
      if (linked?.href) return linked.href;
    }
    if (plan.category === "seo-annual" || plan.category === "seo-monthly") {
      return "/services/seo-services";
    }
    if (plan.category === "ppc") return "/services/google-ads-ppc";
    if (plan.category === "ugc") return "/services/ugc-video-services";
    const matched = services.find((s) => slugifyCategory(s.slug || s.title) === plan.category);
    return matched?.href || "/services";
  };

  const filteredPlans = pricingPlans.filter(
    (p) => categoryFilter === "all" || p.category === categoryFilter
  );

  // Live GST previews for modals
  const planBaseNum = Math.max(0, Math.round(Number(planForm.basePrice) || 0));
  const planGstRate = Math.max(0, Number(planForm.gstRate) || 0);
  const planGstAmt = Math.round((planBaseNum * planGstRate) / 100);
  const planTotalAmt = planBaseNum + planGstAmt;

  const svcBaseNum = Math.max(0, Math.round(Number(serviceForm.startingBasePrice) || 0));
  const svcGstRate = Math.max(0, Number(serviceForm.gstRate) || 0);
  const svcGstAmt = Math.round((svcBaseNum * svcGstRate) / 100);
  const svcTotalAmt = svcBaseNum + svcGstAmt;

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab("plans")}
            className={`px-3.5 py-1.5 rounded-md text-[12.5px] font-semibold transition-colors cursor-pointer ${
              subTab === "plans"
                ? "bg-[#0A2E4D] text-white"
                : "text-[#475569] hover:bg-[#F7F9FC]"
            }`}
          >
            Pricing Plans ({pricingPlans.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("services")}
            className={`px-3.5 py-1.5 rounded-md text-[12.5px] font-semibold transition-colors cursor-pointer ${
              subTab === "services"
                ? "bg-[#0A2E4D] text-white"
                : "text-[#475569] hover:bg-[#F7F9FC]"
            }`}
          >
            Service Categories ({services.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onReloadCatalog}
            className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FC] text-[#0A2E4D] px-3 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer"
          >
            <FaSync size={10} /> Refresh
          </button>
          <button
            type="button"
            onClick={subTab === "plans" ? openNewPlan : openNewService}
            className="inline-flex items-center gap-1.5 bg-[#F16336] hover:bg-[#D94E24] text-white px-3.5 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer"
          >
            <FaPlus size={10} /> {subTab === "plans" ? "Add Pricing Plan" : "Add Service"}
          </button>
        </div>
      </div>

      {feedback && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-md text-[13px] font-medium flex items-center justify-between">
          <span className="flex items-center gap-2">
            <FaCheckCircle size={13} /> {feedback}
          </span>
          <button
            type="button"
            onClick={() => setFeedback("")}
            className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
          >
            <FaTimes size={11} />
          </button>
        </div>
      )}

      {/* PRICING PLANS TABLE */}
      {subTab === "plans" &&
        (loading ? (
          <AdminCatalogSkeleton mode="plans" />
        ) : (
          <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5 shadow-xs">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="plan-category-filter"
                className="text-[12px] font-semibold text-[#0A2E4D] whitespace-nowrap"
              >
                Plan Category
              </label>
              <select
                id="plan-category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-1.5 text-[12.5px] font-semibold text-[#0A2E4D] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1463B8]"
              >
                <option value="all">All Categories ({pricingPlans.length})</option>
                {dynamicCategories.map((cat) => {
                  const count = pricingPlans.filter((p) => p.category === cat.id).length;
                  return (
                    <option key={cat.id} value={cat.id}>
                      {cat.label} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
            <span className="text-[12px] text-[#64748B] tabular-nums">
              Showing {filteredPlans.length} of {pricingPlans.length} plans
            </span>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12.5px] border-collapse">
                <thead>
                  <tr className="bg-[#F7F9FC] text-[#64748B] border-b border-[#E2E8F0] text-[11px] uppercase tracking-wider font-bold">
                    <th className="px-4 py-2.5">Plan Name</th>
                    <th className="px-4 py-2.5">Category</th>
                    <th className="px-4 py-2.5">Base Price</th>
                    <th className="px-4 py-2.5">GST (18%)</th>
                    <th className="px-4 py-2.5">Total Payable</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredPlans.map((plan) => (
                    <tr key={plan._id} className="hover:bg-[#F7F9FC]/60 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-bold text-[#0A2E4D] flex items-center gap-2">
                          <span>{plan.name}</span>
                          {plan.recommended && (
                            <span className="text-[11px] font-semibold text-[#F16336]">
                              ({plan.badgeText || "Recommended"})
                            </span>
                          )}
                        </div>
                        <div className="text-[11.5px] text-[#64748B]">
                          {plan.subtitle} · {plan.features?.length || 0} features
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#475569] font-medium">
                        {plan.categoryLabel || categoryMap.get(plan.category) || plan.category}
                        {plan.serviceTitle && (
                          <div className="text-[11px] text-[#64748B] mt-0.5">
                            Service: {plan.serviceTitle}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#0A2E4D] tabular-nums">
                        ₹{Number(plan.basePrice || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3 text-[#475569] tabular-nums">
                        ₹{Number(plan.gstAmount || 0).toLocaleString("en-IN")} ({plan.gstRate ?? 18}%)
                      </td>
                      <td className="px-4 py-3 font-extrabold text-[#1463B8] tabular-nums">
                        ₹{Number(plan.totalPrice || 0).toLocaleString("en-IN")}
                        <span className="text-[11px] font-normal text-[#64748B] ml-1">
                          {plan.billingLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-[11.5px] font-semibold ${
                            plan.active !== false ? "text-emerald-700" : "text-[#94A3B8]"
                          }`}
                        >
                          {plan.active !== false ? "Active" : "Hidden"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                        <a
                          href={resolvePlanHref(plan)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#1463B8] hover:text-[#0A2E4D] p-1.5 rounded transition-colors"
                          title="View Live Page"
                          aria-label={`View ${plan.name} live page`}
                        >
                          <FaEye size={11} />
                        </a>
                        <button
                          type="button"
                          onClick={() => openEditPlan(plan)}
                          className="inline-flex items-center gap-1 border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                        >
                          <FaEdit size={10} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePlan(plan)}
                          className="inline-flex items-center justify-center border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                          title="Delete Plan"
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
        </div>
        ))}

      {/* SERVICES TABLE */}
      {subTab === "services" &&
        (loading ? (
          <AdminCatalogSkeleton mode="services" />
        ) : (
          <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px] border-collapse">
              <thead>
                <tr className="bg-[#F7F9FC] text-[#64748B] border-b border-[#E2E8F0] text-[11px] uppercase tracking-wider font-bold">
                  <th className="px-4 py-2.5">Service Title</th>
                  <th className="px-4 py-2.5">Starting Base</th>
                  <th className="px-4 py-2.5">Incl. 18% GST</th>
                  <th className="px-4 py-2.5">Visibility</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {services.map((svc) => (
                  <tr key={svc._id} className="hover:bg-[#F7F9FC]/60 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#0A2E4D]">{svc.title}</div>
                      <div className="text-[11.5px] text-[#64748B] line-clamp-1 max-w-md">
                        {svc.shortDesc}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#0A2E4D] tabular-nums">
                      ₹{Number(svc.startingBasePrice || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 font-bold text-[#1463B8] tabular-nums">
                      ₹{Number(svc.totalPrice || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 text-[11.5px] text-[#475569]">
                      {[
                        svc.showOnHome !== false ? "Home" : null,
                        svc.showOnServicesHub !== false ? "Services Hub" : null,
                      ]
                        .filter(Boolean)
                        .join(" · ") || "Hidden"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-[11.5px] font-semibold ${
                          svc.active !== false ? "text-emerald-700" : "text-[#94A3B8]"
                        }`}
                      >
                        {svc.active !== false ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                      <a
                        href={svc.href || "/services"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#1463B8] hover:text-[#0A2E4D] p-1.5 rounded transition-colors"
                        title="View Live Page"
                        aria-label={`View ${svc.title} live page`}
                      >
                        <FaEye size={11} />
                      </a>
                      <button
                        type="button"
                        onClick={() => openEditService(svc)}
                        className="inline-flex items-center gap-1 border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                      >
                        <FaEdit size={10} /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteService(svc)}
                        className="inline-flex items-center justify-center border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                        title="Delete Service"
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
        ))}

      {/* PRICING PLAN MODAL */}
      {editingPlan && (
        <div className="fixed inset-0 bg-[#061A2C]/60 backdrop-blur-xs flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative">
            <button
              type="button"
              onClick={() => setEditingPlan(null)}
              className="absolute right-4 top-4 text-[#64748B] hover:text-[#0A2E4D] cursor-pointer"
            >
              <FaTimes size={14} />
            </button>

            <h2 className="text-lg font-bold text-[#0A2E4D] mb-4">
              {editingPlan._id ? `Edit Pricing Plan: ${editingPlan.name}` : "Add New Pricing Plan"}
            </h2>

            <form onSubmit={handleSavePlan} className="space-y-3.5 text-[13px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Category *</label>
                  <select
                    value={planForm.category}
                    onChange={(e) => setPlanForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 cursor-pointer"
                  >
                    {dynamicCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                    <option value="__custom__">+ Create Custom Category...</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">
                    Linked Service (Optional)
                  </label>
                  <select
                    value={planForm.serviceId}
                    onChange={(e) => setPlanForm((p) => ({ ...p, serviceId: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 cursor-pointer"
                  >
                    <option value="">No specific service link</option>
                    {services.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {planForm.category === "__custom__" && (
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">
                    Custom Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={planForm.customCategoryLabel}
                    onChange={(e) =>
                      setPlanForm((p) => ({ ...p, customCategoryLabel: e.target.value }))
                    }
                    placeholder="e.g. Social Media Retainers"
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
              )}

              <div>
                <label className="block font-semibold text-[#0A2E4D] mb-1">Plan Name *</label>
                <input
                  type="text"
                  required
                  value={planForm.name}
                  onChange={(e) => setPlanForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. SEO + Website"
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={planForm.subtitle}
                    onChange={(e) => setPlanForm((p) => ({ ...p, subtitle: e.target.value }))}
                    placeholder="Package + Informative Website"
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Billing Label</label>
                  <input
                    type="text"
                    value={planForm.billingLabel}
                    onChange={(e) => setPlanForm((p) => ({ ...p, billingLabel: e.target.value }))}
                    placeholder="1-Year Package or / month"
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Base Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={planForm.basePrice}
                    onChange={(e) => setPlanForm((p) => ({ ...p, basePrice: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">GST Rate (%)</label>
                  <input
                    type="number"
                    value={planForm.gstRate}
                    onChange={(e) => setPlanForm((p) => ({ ...p, gstRate: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Sort Order</label>
                  <input
                    type="number"
                    value={planForm.order}
                    onChange={(e) => setPlanForm((p) => ({ ...p, order: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 tabular-nums"
                  />
                </div>
              </div>

              {/* Live 18% GST Preview */}
              <div className="rounded-md bg-[#FDF8F2] border border-[#E2E8F0] px-4 py-2.5 flex flex-wrap justify-between gap-2 text-[12.5px] tabular-nums">
                <span>Base: <strong>₹{planBaseNum.toLocaleString("en-IN")}</strong></span>
                <span>GST @{planGstRate}%: <strong>₹{planGstAmt.toLocaleString("en-IN")}</strong></span>
                <span className="text-[#F16336] font-extrabold">
                  Final Total: ₹{planTotalAmt.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Ideal For / Note</label>
                  <input
                    type="text"
                    value={planForm.ideal}
                    onChange={(e) => setPlanForm((p) => ({ ...p, ideal: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">
                    Razorpay Purpose Label
                  </label>
                  <input
                    type="text"
                    value={planForm.purposeParam}
                    onChange={(e) => setPlanForm((p) => ({ ...p, purposeParam: e.target.value }))}
                    placeholder="SEO + Website Package"
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0A2E4D] mb-1">
                  Deliverables / Features (one per line)
                </label>
                <textarea
                  rows={5}
                  value={planForm.featuresText}
                  onChange={(e) => setPlanForm((p) => ({ ...p, featuresText: e.target.value }))}
                  placeholder={"SEO Optimization\nGEO Optimization\nGoogle Maps Ranking"}
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[12.5px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={planForm.recommended}
                    onChange={(e) =>
                      setPlanForm((p) => ({ ...p, recommended: e.target.checked }))
                    }
                    className="accent-[#F16336]"
                  />
                  Highlight as Best Value / Recommended
                </label>
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={planForm.active}
                    onChange={(e) => setPlanForm((p) => ({ ...p, active: e.target.checked }))}
                    className="accent-[#0A2E4D]"
                  />
                  Active on Website
                </label>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingPlan(null)}
                  className="px-4 py-2 rounded-md border border-[#CBD5E1] text-[#475569] font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving && <FaSpinner className="animate-spin" size={12} />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SERVICE MODAL */}
      {editingService && (
        <div className="fixed inset-0 bg-[#061A2C]/60 backdrop-blur-xs flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative">
            <button
              type="button"
              onClick={() => setEditingService(null)}
              className="absolute right-4 top-4 text-[#64748B] hover:text-[#0A2E4D] cursor-pointer"
            >
              <FaTimes size={14} />
            </button>

            <h2 className="text-lg font-bold text-[#0A2E4D] mb-4">
              {editingService._id
                ? `Edit Service: ${editingService.title}`
                : "Add New Service"}
            </h2>

            <form onSubmit={handleSaveService} className="space-y-3.5 text-[13px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={serviceForm.title}
                    onChange={(e) => setServiceForm((s) => ({ ...s, title: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Target Link (href)</label>
                  <input
                    type="text"
                    value={serviceForm.href}
                    onChange={(e) => setServiceForm((s) => ({ ...s, href: e.target.value }))}
                    placeholder="/services/seo-services"
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Starting Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={serviceForm.startingBasePrice}
                    onChange={(e) =>
                      setServiceForm((s) => ({ ...s, startingBasePrice: e.target.value }))
                    }
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">GST (%)</label>
                  <input
                    type="number"
                    value={serviceForm.gstRate}
                    onChange={(e) => setServiceForm((s) => ({ ...s, gstRate: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Icon</label>
                  <select
                    value={serviceForm.iconKey}
                    onChange={(e) => setServiceForm((s) => ({ ...s, iconKey: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0A2E4D] mb-1">Order</label>
                  <input
                    type="number"
                    value={serviceForm.order}
                    onChange={(e) => setServiceForm((s) => ({ ...s, order: e.target.value }))}
                    className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 tabular-nums"
                  />
                </div>
              </div>

              <div className="rounded-md bg-[#FDF8F2] border border-[#E2E8F0] px-4 py-2 flex flex-wrap justify-between gap-2 text-[12.5px] tabular-nums">
                <span>Starting Base: <strong>₹{svcBaseNum.toLocaleString("en-IN")}</strong></span>
                <span>GST @{svcGstRate}%: <strong>₹{svcGstAmt.toLocaleString("en-IN")}</strong></span>
                <span className="text-[#F16336] font-extrabold">
                  Incl. GST: ₹{svcTotalAmt.toLocaleString("en-IN")}
                </span>
              </div>

              <div>
                <label className="block font-semibold text-[#0A2E4D] mb-1">
                  Card Summary (shown on Home &amp; Services Hub)
                </label>
                <textarea
                  rows={2}
                  value={serviceForm.shortDesc}
                  onChange={(e) => setServiceForm((s) => ({ ...s, shortDesc: e.target.value }))}
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0A2E4D] mb-1">Billing Note</label>
                <input
                  type="text"
                  value={serviceForm.billingNote}
                  onChange={(e) => setServiceForm((s) => ({ ...s, billingNote: e.target.value }))}
                  placeholder="GST @18%: ₹4,320 · Total ₹28,320 incl. GST"
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0A2E4D] mb-1">
                  Key Bullet Points (one per line)
                </label>
                <textarea
                  rows={3}
                  value={serviceForm.pointsText}
                  onChange={(e) => setServiceForm((s) => ({ ...s, pointsText: e.target.value }))}
                  className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2 text-[12.5px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={serviceForm.showOnHome}
                    onChange={(e) =>
                      setServiceForm((s) => ({ ...s, showOnHome: e.target.checked }))
                    }
                    className="accent-[#0A2E4D]"
                  />
                  Show on Home
                </label>
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={serviceForm.showOnServicesHub}
                    onChange={(e) =>
                      setServiceForm((s) => ({ ...s, showOnServicesHub: e.target.checked }))
                    }
                    className="accent-[#0A2E4D]"
                  />
                  Show on /services Hub
                </label>
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={serviceForm.active}
                    onChange={(e) => setServiceForm((s) => ({ ...s, active: e.target.checked }))}
                    className="accent-[#F16336]"
                  />
                  Active
                </label>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded-md border border-[#CBD5E1] text-[#475569] font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving && <FaSpinner className="animate-spin" size={12} />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

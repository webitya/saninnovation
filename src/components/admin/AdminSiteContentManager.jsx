"use client";

import { useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSpinner,
  FaCheckCircle,
  FaEye,
} from "react-icons/fa";
import { AdminSiteContentSkeleton } from "@/components/admin/AdminSkeletons";

export default function AdminSiteContentManager({
  faqs,
  setFaqs,
  testimonials,
  setTestimonials,
  teamMembers,
  setTeamMembers,
  loading = false,
}) {
  const [subTab, setSubTab] = useState("faqs"); // faqs | testimonials | team_members
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [modalItem, setModalItem] = useState(null);
  const [form, setForm] = useState({});

  const openModal = (type, existing = null) => {
    setModalItem({ type, _id: existing?._id || null });
    if (type === "faqs") {
      setForm({
        q: existing?.q || "",
        a: existing?.a || "",
        showOnHome: existing?.showOnHome ?? false,
        order: String(existing?.order ?? faqs.length + 1),
        active: existing?.active !== false,
      });
    } else if (type === "testimonials") {
      setForm({
        name: existing?.name || "",
        role: existing?.role || "",
        quote: existing?.quote || "",
        order: String(existing?.order ?? testimonials.length + 1),
        active: existing?.active !== false,
      });
    } else {
      setForm({
        name: existing?.name || "",
        role: existing?.role || "",
        credential: existing?.credential || "",
        bio: existing?.bio || "",
        iconKey: existing?.iconKey || "user",
        badgeIconKey: existing?.badgeIconKey || "google",
        showOnHome: existing?.showOnHome !== false,
        order: String(existing?.order ?? teamMembers.length + 1),
        active: existing?.active !== false,
      });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!modalItem) return;
    setSaving(true);
    setFeedback("");
    const isEdit = Boolean(modalItem._id);
    const type = modalItem.type;

    try {
      const res = await fetch("/api/admin/content", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          ...(isEdit ? { id: modalItem._id } : {}),
          item: { ...form, order: Number(form.order) || 1 },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      const updater = (prev) =>
        isEdit ? prev.map((x) => (x._id === modalItem._id ? data.item : x)) : [...prev, data.item];

      if (type === "faqs") setFaqs(updater);
      else if (type === "testimonials") setTestimonials(updater);
      else setTeamMembers(updater);

      setModalItem(null);
      setFeedback("Saved.");
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!confirm("Delete this record permanently?")) return;
    try {
      const res = await fetch("/api/admin/content", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });
      if (!res.ok) throw new Error("Failed to delete");
      const filter = (prev) => prev.filter((x) => x._id !== id);
      if (type === "faqs") setFaqs(filter);
      else if (type === "testimonials") setTestimonials(filter);
      else setTeamMembers(filter);
      setFeedback("Deleted.");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "faqs", label: `FAQs (${faqs.length})` },
            { id: "testimonials", label: `Testimonials (${testimonials.length})` },
            { id: "team_members", label: `Team (${teamMembers.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-1.5 rounded-md text-[12.5px] font-semibold cursor-pointer ${
                subTab === t.id
                  ? "bg-[#0A2E4D] text-white"
                  : "text-[#475569] hover:bg-[#F7F9FC]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openModal(subTab, null)}
          className="inline-flex items-center gap-1.5 bg-[#F16336] hover:bg-[#D94E24] text-white px-3.5 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer"
        >
          <FaPlus size={10} />
          {subTab === "faqs" && "Add FAQ"}
          {subTab === "testimonials" && "Add Testimonial"}
          {subTab === "team_members" && "Add Team Member"}
        </button>
      </div>

      {feedback && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2 rounded-md text-[12.5px] font-medium flex items-center justify-between">
          <span className="flex items-center gap-2">
            <FaCheckCircle size={12} /> {feedback}
          </span>
          <button type="button" onClick={() => setFeedback("")} className="cursor-pointer">
            <FaTimes size={11} />
          </button>
        </div>
      )}

      {/* FAQS LIST */}
      {subTab === "faqs" &&
        (loading ? (
          <AdminSiteContentSkeleton mode="faqs" />
        ) : (
          <div className="bg-white border border-[#E2E8F0] rounded-lg divide-y divide-[#E2E8F0] shadow-xs">
          {faqs.map((faq) => (
            <div key={faq._id} className="p-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="font-bold text-[#0A2E4D] text-[13.5px]">
                  {faq.q}{" "}
                  {faq.showOnHome && (
                    <span className="text-[11px] font-semibold text-[#1463B8] ml-1.5">
                      (Home)
                    </span>
                  )}
                </div>
                <p className="text-[12.5px] text-[#475569] mt-1 leading-relaxed">{faq.a}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href="/faq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#1463B8] hover:text-[#0A2E4D] p-1.5 rounded transition-colors"
                  title="View FAQ Page"
                >
                  <FaEye size={11} />
                </a>
                <button
                  type="button"
                  onClick={() => openModal("faqs", faq)}
                  className="border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold cursor-pointer inline-flex items-center gap-1"
                >
                  <FaEdit size={10} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete("faqs", faq._id)}
                  className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                >
                  <FaTrash size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
        ))}

      {/* TESTIMONIALS LIST */}
      {subTab === "testimonials" &&
        (loading ? (
          <AdminSiteContentSkeleton mode="testimonials" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div
              key={t._id}
              className="bg-white border border-[#E2E8F0] rounded-lg p-5 flex flex-col justify-between shadow-xs"
            >
              <div>
                <p className="text-[13px] text-[#334155] leading-relaxed mb-3">{t.quote}</p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#0A2E4D] text-[13.5px]">{t.name}</div>
                  <div className="text-[11.5px] text-[#64748B]">{t.role}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#1463B8] hover:text-[#0A2E4D] p-1.5 rounded transition-colors"
                    title="View on Home Page"
                  >
                    <FaEye size={11} />
                  </a>
                  <button
                    type="button"
                    onClick={() => openModal("testimonials", t)}
                    className="border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete("testimonials", t._id)}
                    className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                  >
                    <FaTrash size={10} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        ))}

      {/* TEAM LIST */}
      {subTab === "team_members" &&
        (loading ? (
          <AdminSiteContentSkeleton mode="team_members" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teamMembers.map((m) => (
            <div
              key={m._id}
              className="bg-white border border-[#E2E8F0] rounded-lg p-5 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="font-bold text-[#0A2E4D] text-[14.5px]">{m.name}</div>
                <div className="text-[12px] font-semibold text-[#1463B8] mt-0.5">
                  {m.role} · {m.credential}
                </div>
                <p className="text-[13px] text-[#475569] mt-2 leading-relaxed">{m.bio}</p>
              </div>
              <div className="pt-3 mt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                <span className="text-[11.5px] text-[#64748B]">
                  {m.showOnHome !== false ? "Shown on Home & Team" : "Team Page Only"}
                </span>
                <div className="flex items-center gap-1.5">
                  <a
                    href="/about-us/our-team"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#1463B8] hover:text-[#0A2E4D] p-1.5 rounded transition-colors"
                    title="View Team Page"
                  >
                    <FaEye size={11} />
                  </a>
                  <button
                    type="button"
                    onClick={() => openModal("team_members", m)}
                    className="border border-[#CBD5E1] bg-white hover:bg-[#EEF5FC] text-[#0A2E4D] px-2.5 py-1 rounded text-[11.5px] font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete("team_members", m._id)}
                    className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded cursor-pointer"
                  >
                    <FaTrash size={10} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        ))}

      {/* EDIT / CREATE MODAL */}
      {modalItem && (
        <div className="fixed inset-0 bg-[#061A2C]/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setModalItem(null)}
              className="absolute right-4 top-4 text-[#64748B] hover:text-[#0A2E4D] cursor-pointer"
            >
              <FaTimes size={14} />
            </button>

            <h2 className="text-lg font-bold text-[#0A2E4D] mb-4">
              {modalItem._id ? "Edit Record" : "Add Record"}
            </h2>

            <form onSubmit={handleSave} className="space-y-3.5 text-[13px]">
              {modalItem.type === "faqs" && (
                <>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Question *</label>
                    <input
                      type="text"
                      required
                      value={form.q || ""}
                      onChange={(e) => setForm((f) => ({ ...f, q: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Answer *</label>
                    <textarea
                      rows={4}
                      required
                      value={form.a || ""}
                      onChange={(e) => setForm((f) => ({ ...f, a: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(form.showOnHome)}
                      onChange={(e) => setForm((f) => ({ ...f, showOnHome: e.target.checked }))}
                    />
                    Show on Home FAQ Accordion
                  </label>
                </>
              )}

              {modalItem.type === "testimonials" && (
                <>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Client Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name || ""}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Role &amp; City *</label>
                    <input
                      type="text"
                      required
                      value={form.role || ""}
                      onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Quote *</label>
                    <textarea
                      rows={4}
                      required
                      value={form.quote || ""}
                      onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                </>
              )}

              {modalItem.type === "team_members" && (
                <>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Name / Title *</label>
                    <input
                      type="text"
                      required
                      value={form.name || ""}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#0A2E4D] mb-1">Role *</label>
                      <input
                        type="text"
                        required
                        value={form.role || ""}
                        onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                        className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#0A2E4D] mb-1">Credential</label>
                      <input
                        type="text"
                        value={form.credential || ""}
                        onChange={(e) => setForm((f) => ({ ...f, credential: e.target.value }))}
                        className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A2E4D] mb-1">Bio *</label>
                    <textarea
                      rows={3}
                      required
                      value={form.bio || ""}
                      onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                      className="w-full bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-2"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 font-semibold text-[#0A2E4D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.showOnHome !== false}
                      onChange={(e) => setForm((f) => ({ ...f, showOnHome: e.target.checked }))}
                    />
                    Show on Home Page
                  </label>
                </>
              )}

              <div>
                <label className="block font-semibold text-[#0A2E4D] mb-1">Sort Order</label>
                <input
                  type="number"
                  value={form.order || "1"}
                  onChange={(e) => setForm((f) => ({ ...f, order: e.target.value }))}
                  className="w-28 bg-[#F7F9FC] border border-[#CBD5E1] rounded-md px-3 py-1.5 tabular-nums"
                />
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  className="px-4 py-2 rounded-md border border-[#CBD5E1] text-[#475569] font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] text-white font-semibold cursor-pointer"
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

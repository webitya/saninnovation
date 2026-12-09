import Link from "next/link";
import {
  FaShieldAlt,
  FaGavel,
  FaFileAlt,
  FaTruck,
  FaTimesCircle,
  FaCheckCircle,
} from "react-icons/fa";

const policyNav = [
  { href: "/privacy-policy", label: "Privacy Policy", icon: FaShieldAlt },
  { href: "/terms-of-service", label: "Terms of Service", icon: FaGavel },
  { href: "/refund-policy", label: "Refund Policy", icon: FaFileAlt },
  { href: "/shipping-policy", label: "Shipping & Delivery Policy", icon: FaTruck },
  { href: "/cancellation-returns", label: "Cancellation & Returns", icon: FaTimesCircle },
];

export default function LegalPageLayout({
  currentPath,
  title,
  subtitle,
  effectiveLabel,
  effectiveDate,
  intro,
  sections,
}) {
  const activePolicy = policyNav.find((p) => p.href === currentPath);
  const HeaderIcon = activePolicy?.icon || FaFileAlt;

  return (
    <div className="w-full bg-white">
      {/* Compact Header */}
      <section className="w-full bg-grid-light py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#EEF5FC] border border-[#E2E8F0] text-[#1463B8] flex items-center justify-center shrink-0 mt-0.5">
            <HeaderIcon size={18} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0A2E4D] tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[14.5px] sm:text-[15.5px] text-[#475569] mt-1.5 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
            {effectiveDate && (
              <p className="text-[13px] text-[#64748B] mt-2">
                <span className="font-semibold text-[#0A2E4D]">
                  {effectiveLabel || "Effective Date"}:
                </span>{" "}
                {effectiveDate}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Policy Sidebar */}
      <section className="w-full bg-grid-slate py-9 sm:py-11 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-lg p-4 shadow-xs lg:sticky lg:top-20">
            <h2 className="text-[13px] font-bold text-[#0A2E4D] mb-2.5 px-2">
              Legal &amp; Policy Documents
            </h2>
            <nav
              aria-label="Legal policies"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1"
            >
              {policyNav.map((item) => {
                const active = currentPath === item.href;
                const NavIcon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-colors ${
                      active
                        ? "bg-[#0A2E4D] text-white font-semibold"
                        : "text-[#475569] hover:bg-[#F7F9FC] hover:text-[#0A2E4D] font-medium"
                    }`}
                  >
                    <NavIcon
                      size={12}
                      className={active ? "text-[#F16336]" : "text-[#64748B]"}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Policy Clauses */}
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-lg p-5 sm:p-8 shadow-xs space-y-6">
            {intro && (
              <p className="text-[14.5px] text-[#334155] leading-[1.65] pb-5 border-b border-[#E2E8F0]">
                {intro}
              </p>
            )}

            <div className="space-y-6">
              {sections.map((sec) => (
                <section key={sec.title} className="space-y-2.5">
                  <h2 className="text-[17px] font-bold text-[#0A2E4D]">{sec.title}</h2>
                  {sec.content && (
                    <p className="text-[14px] text-[#475569] leading-[1.65]">{sec.content}</p>
                  )}
                  {sec.paragraphs && (
                    <div className="space-y-2.5">
                      {sec.paragraphs.map((p, i) => (
                        <p key={i} className="text-[14px] text-[#475569] leading-[1.65]">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}
                  {sec.list && (
                    <ul className="space-y-2 pt-0.5">
                      {sec.list.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[14px] text-[#475569] leading-[1.6]"
                        >
                          <FaCheckCircle
                            size={12}
                            className="text-[#F16336] mt-1 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.contactList && (
                    <ul className="space-y-1.5 pt-1 bg-[#F7F9FC] border border-[#E2E8F0] rounded-md p-3.5">
                      {sec.contactList.map((item, i) => (
                        <li key={i} className="text-[13.5px] text-[#334155]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

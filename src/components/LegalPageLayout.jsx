import Link from "next/link";

const policyNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/shipping-policy", label: "Shipping & Delivery Policy" },
  { href: "/cancellation-returns", label: "Cancellation & Returns" },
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
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2E4D] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[15.5px] text-[#475569] mt-2.5 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
          {effectiveDate && (
            <p className="text-[13px] text-[#64748B] mt-3">
              <span className="font-semibold text-[#0A2E4D]">
                {effectiveLabel || "Effective Date"}:
              </span>{" "}
              {effectiveDate}
            </p>
          )}
        </div>
      </section>

      {/* Main Content + Policy Sidebar */}
      <section className="w-full bg-[#F7F9FC] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-xs lg:sticky lg:top-24">
            <h2 className="text-[13px] font-bold text-[#0A2E4D] mb-3 px-2">
              Legal &amp; Policy Documents
            </h2>
            <nav aria-label="Legal policies" className="space-y-1">
              {policyNav.map((item) => {
                const active = currentPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-2.5 rounded-md text-[13.5px] transition-colors ${
                      active
                        ? "bg-[#0A2E4D] text-white font-semibold"
                        : "text-[#475569] hover:bg-[#F7F9FC] hover:text-[#0A2E4D] font-medium"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Policy Clauses */}
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-10 shadow-xs space-y-8">
            {intro && (
              <p className="text-[15px] text-[#334155] leading-[1.7] pb-6 border-b border-[#E2E8F0]">
                {intro}
              </p>
            )}

            <div className="space-y-8">
              {sections.map((sec) => (
                <section key={sec.title} className="space-y-3">
                  <h2 className="text-[18px] font-bold text-[#0A2E4D]">{sec.title}</h2>
                  {sec.content && (
                    <p className="text-[14.5px] text-[#475569] leading-[1.7]">{sec.content}</p>
                  )}
                  {sec.paragraphs && (
                    <div className="space-y-3">
                      {sec.paragraphs.map((p, i) => (
                        <p key={i} className="text-[14.5px] text-[#475569] leading-[1.7]">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}
                  {sec.list && (
                    <ul className="space-y-2 pt-1">
                      {sec.list.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[14.5px] text-[#475569] leading-[1.65]"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F16336] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.contactList && (
                    <ul className="space-y-2 pt-1 bg-[#F7F9FC] border border-[#E2E8F0] rounded-md p-4">
                      {sec.contactList.map((item, i) => (
                        <li key={i} className="text-[14px] text-[#334155]">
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

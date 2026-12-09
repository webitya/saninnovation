export const metadata = {
  title: "Our Team | San Innovation Eservice Pvt. Ltd.",
  description:
    "Meet the Google Partner and Meta Blueprint certified specialists behind San Innovation in Ranchi.",
};

import Link from "next/link";
import {
  FaArrowRight,
  FaGoogle,
  FaFacebook,
  FaVideo,
  FaCode,
  FaPhone,
  FaUserTie,
  FaBullseye,
} from "react-icons/fa";

const teamMembers = [
  {
    avatarIcon: FaUserTie,
    name: "San Innovation Leadership",
    role: "Technical SEO & Growth Strategy",
    credential: "Google Partner Certified",
    icon: FaGoogle,
    bio: "Specializes in Technical SEO, Core Web Vitals architecture, E-E-A-T authority building, and multi-city search expansion across Jharkhand.",
  },
  {
    avatarIcon: FaBullseye,
    name: "PPC & Paid Media Lead",
    role: "Performance Acquisition",
    credential: "Meta Blueprint & Search Certified",
    icon: FaFacebook,
    bio: "Manages high-intent Google Search, Display, and Meta ad funnels engineered to maximize ROAS and lower cost-per-lead.",
  },
  {
    avatarIcon: FaVideo,
    name: "UGC & Creative Strategist",
    role: "Creator Storytelling & Reels",
    credential: "Short-Form Conversion Specialist",
    icon: FaVideo,
    bio: "Leads creator vetting, scroll-stopping hook scripts, and iterative A/B creative testing for authentic brand trust.",
  },
  {
    avatarIcon: FaCode,
    name: "Web & Analytics Engineering",
    role: "Conversion Web Development",
    credential: "Core Web Vitals & Schema Specialist",
    icon: FaCode,
    bio: "Builds fast, mobile-first Next.js and responsive websites wired with clean conversion tracking and structured JSON-LD.",
  },
];

export default function OurTeam() {
  return (
    <div className="w-full bg-white">
      {/* Editorial Header */}
      <section className="w-full bg-grid-light py-9 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A2E4D] tracking-tight leading-[1.1]">
            Meet the <span className="text-[#1463B8]">Certified Specialists</span>
          </h1>
          <p className="text-[#475569] text-[15.5px] leading-[1.6] max-w-2xl mx-auto">
            Every campaign at San Innovation is executed by dedicated practitioners in SEO, paid search, UGC video, and high-speed web engineering.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="w-full bg-grid-slate py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {teamMembers.map((member) => {
            const Icon = member.icon;
            const AvatarIcon = member.avatarIcon;
            return (
              <div
                key={member.name}
                className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden flex flex-col justify-between shadow-xs"
              >
                <div className="p-6 text-center flex-1 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#EEF5FC] border border-[#E2E8F0] flex items-center justify-center text-[#1463B8] mb-3.5">
                    <AvatarIcon size={22} />
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1463B8] mb-2.5">
                    <Icon size={12} />
                    {member.credential}
                  </div>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">{member.bio}</p>
                </div>
                <div className="bg-[#F16336] text-white px-4 py-3.5 text-center">
                  <h2 className="text-[15px] font-bold">{member.name}</h2>
                  <p className="text-[12px] text-white/90 mt-0.5">{member.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Working Style */}
      <section className="w-full bg-grid-light py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-t border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto grid border-t border-l border-[#E2E8F0] md:grid-cols-3 bg-white/95">
          <div className="p-6 border-r border-b border-[#E2E8F0]">
            <h3 className="text-[15.5px] font-bold text-[#0A2E4D] mb-1.5">Direct Access</h3>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              You collaborate directly with the strategist and engineer managing your account—never through generic support tickets.
            </p>
          </div>
          <div className="p-6 border-r border-b border-[#E2E8F0]">
            <h3 className="text-[15.5px] font-bold text-[#0A2E4D] mb-1.5">Weekly Sync Rhythm</h3>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              Regular WhatsApp and call check-ins keep campaign optimizations aligned with real sales feedback from your team.
            </p>
          </div>
          <div className="p-6 border-r border-b border-[#E2E8F0]">
            <h3 className="text-[15.5px] font-bold text-[#0A2E4D] mb-1.5">Accountable Ownership</h3>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              From technical audits to creative refreshes, every specialist is measured on real lead quality and return on spend.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full bg-grid-navy py-11 sm:py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Work Directly With Our Ranchi Specialists
          </h2>
          <p className="text-[#CBD5E1] text-[14.5px] leading-relaxed">
            Schedule a discovery call to review your current search rankings, ad spend efficiency, or website performance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F16336] hover:bg-[#D94E24] px-6 py-3 text-[14px] font-semibold text-white transition-colors"
            >
              Book a Strategy Call <FaArrowRight size={11} />
            </Link>
            <a
              href="tel:9470352144"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 hover:bg-white/10 px-6 py-3 text-[14px] font-semibold text-white transition-colors tabular-nums"
            >
              <FaPhone size={12} /> Call 9470352144
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

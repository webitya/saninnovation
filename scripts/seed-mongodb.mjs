import fs from "node:fs";
import path from "node:path";
import { MongoClient } from "mongodb";

// Load MONGODB_URI from .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const val = match[2].trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

function calcGst(basePrice, gstRate = 18) {
  const base = Math.round(Number(basePrice) || 0);
  const gstAmount = Math.round((base * gstRate) / 100);
  return { basePrice: base, gstRate, gstAmount, totalPrice: base + gstAmount };
}

const SERVICES = [
  {
    slug: "seo-aeo-geo-maps",
    title: "SEO, AEO, GEO & Google Maps",
    shortDesc:
      "1-Year SEO + GEO + AEO, Google Maps Ranking, 1000+ Backlinks, and AI-Powered Google Review QR from ₹24,000 + 18% GST.",
    description:
      "1-Year Complete SEO, GEO, AEO, Google Maps ranking, 1000+ backlinks, and AI-Powered Google Review QR system.",
    startingBasePrice: 24000,
    gstRate: 18,
    billingNote: "1-Year Complete Package · Monthly from ₹8,000 + GST",
    href: "/services/seo-services",
    iconKey: "search",
    points: [
      "AEO, GEO & AI Search Optimization",
      "Google Business Profile & Map Posts",
      "AI-Powered Google Review QR included",
    ],
    showOnHome: true,
    showOnServicesHub: true,
    order: 1,
    active: true,
  },
  {
    slug: "seo-informative-website",
    title: "SEO + Informative Website",
    shortDesc:
      "Complete 1-Year SEO Package paired with a fast, mobile-friendly, SEO-ready business website at ₹28,000 + 18% GST.",
    description:
      "Everything in our 1-Year SEO Package plus a mobile-friendly, fast-loading informative website built to rank.",
    startingBasePrice: 28000,
    gstRate: 18,
    billingNote: "1-Year Package + Informative Website",
    href: "/services/seo-services",
    iconKey: "desktop",
    points: [
      "Complete 1-Year SEO + Maps + Review QR",
      "SEO-ready page & contact structure",
      "Fast-loading mobile-first design",
    ],
    showOnHome: true,
    showOnServicesHub: true,
    order: 2,
    active: true,
  },
  {
    slug: "google-ads-ppc",
    title: "Google Ads & PPC",
    shortDesc:
      "Precision-targeted search, display, and remarketing campaigns engineered for lower cost-per-lead from ₹10,000 + 18% GST.",
    description:
      "Immediate customer acquisition capturing high-intent buyers actively searching for your products and services right now.",
    startingBasePrice: 10000,
    gstRate: 18,
    billingNote: "Monthly Management Fee (Ad spend extra)",
    href: "/services/google-ads-ppc",
    iconKey: "bullseye",
    points: [
      "Search, Display & Remarketing setup",
      "Conversion tracking & landing page alignment",
      "Bid & negative keyword optimization for ROAS",
    ],
    showOnHome: true,
    showOnServicesHub: true,
    order: 3,
    active: true,
  },
  {
    slug: "ugc-video-services",
    title: "UGC Video Services",
    shortDesc:
      "Creator-led, scroll-stopping vertical video ads built around real human stories for Meta Reels from ₹12,000 + 18% GST.",
    description:
      "Authentic, creator-led vertical videos for Meta and Instagram Reels designed to build instant human trust and convert.",
    startingBasePrice: 12000,
    gstRate: 18,
    billingNote: "Per Creative Package",
    href: "/services/ugc-video-services",
    iconKey: "video",
    points: [
      "Vetted creator sourcing & direction",
      "Hook-optimized vertical Meta ad edits",
      "A/B testing variations, captions & thumbnails",
    ],
    showOnHome: true,
    showOnServicesHub: true,
    order: 4,
    active: true,
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortDesc:
      "Consistent brand storytelling and community growth across Instagram, Facebook, and LinkedIn without fluff.",
    description:
      "Full-calendar content planning, visual storytelling, and community management for regional and national brands.",
    startingBasePrice: 12000,
    gstRate: 18,
    billingNote: "Monthly Retainer",
    href: "/services",
    iconKey: "share",
    points: [
      "Monthly content calendar & creative posts",
      "Instagram, Facebook & LinkedIn growth",
      "Engagement tracking & monthly reports",
    ],
    showOnHome: true,
    showOnServicesHub: false,
    order: 5,
    active: true,
  },
  {
    slug: "ai-search-geo",
    title: "AI Search & GEO",
    shortDesc:
      "Entity architecture and E-E-A-T authority building so your brand appears in Google AI Overviews and ChatGPT.",
    description:
      "Generative Engine Optimization (GEO) and structured schema architecture for modern AI-assisted discovery.",
    startingBasePrice: 15000,
    gstRate: 18,
    billingNote: "Monthly or Integrated in 1-Year SEO",
    href: "/services/seo-services",
    iconKey: "brain",
    points: [
      "AI Overview & SGE citation optimization",
      "Structured JSON-LD entity graph",
      "E-E-A-T credibility signals",
    ],
    showOnHome: true,
    showOnServicesHub: false,
    order: 6,
    active: true,
  },
];

const PRICING_PLANS = [
  {
    category: "seo-annual",
    name: "SEO Package",
    subtitle: "Complete 1-Year Service Package",
    ideal: "5–15 Keywords · 1000+ Backlinks · AI Review QR",
    basePrice: 24000,
    gstRate: 18,
    billingLabel: "1-Year Package",
    recommended: false,
    badgeText: "",
    purposeParam: "SEO Package (1-Year)",
    features: [
      "SEO Optimization",
      "GEO Optimization",
      "On-Page SEO",
      "Off-Page SEO",
      "Google Maps Ranking",
      "Google Map Post",
      "5–15 Keywords",
      "AEO Optimization",
      "Keyword Research",
      "Technical SEO",
      "Google Business Profile",
      "AI Search Optimization",
      "1000+ Backlinks",
      "AI-Powered Google Review QR",
    ],
    order: 1,
    active: true,
  },
  {
    category: "seo-annual",
    name: "SEO + Website",
    subtitle: "Package + Informative Website",
    ideal: "Everything in SEO Package + Informative Website",
    basePrice: 28000,
    gstRate: 18,
    billingLabel: "1-Year Package",
    recommended: true,
    badgeText: "Best Value",
    purposeParam: "SEO + Website Package",
    features: [
      "Everything in the SEO Package",
      "Google Maps ranking included",
      "AI-Powered Google Review QR included",
      "Informative business website",
      "Mobile-friendly, fast-loading design",
      "SEO-ready page structure",
      "Clear service and contact pages",
      "Built to work with your ongoing SEO",
    ],
    order: 2,
    active: true,
  },
  {
    category: "seo-monthly",
    name: "Starter",
    subtitle: "Monthly SEO Retainer",
    ideal: "Ideal for startups & local businesses",
    basePrice: 8000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: false,
    badgeText: "",
    purposeParam: "SEO Monthly (Starter)",
    features: [
      "2 SEO-Optimised Blogs",
      "300 High-Quality Backlinks",
      "Google Business Profile Setup",
      "Monthly Performance Report",
      "Basic Keyword Research & On-Page SEO",
    ],
    order: 3,
    active: true,
  },
  {
    category: "seo-monthly",
    name: "Growth",
    subtitle: "Monthly SEO Retainer",
    ideal: "For growing brands scaling search",
    basePrice: 15000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: false,
    badgeText: "",
    purposeParam: "SEO Monthly (Growth)",
    features: [
      "4 SEO-Optimised Blogs",
      "400 Premium Backlinks",
      "20+ Target Keywords",
      "GBP Optimisation & Local Citations",
      "Technical SEO Audit & Bi-Weekly Reports",
    ],
    order: 4,
    active: true,
  },
  {
    category: "seo-monthly",
    name: "Pro",
    subtitle: "Monthly SEO Retainer",
    ideal: "For established businesses scaling fast",
    basePrice: 20000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: false,
    badgeText: "",
    purposeParam: "SEO Monthly (Pro)",
    features: [
      "8 SEO-Optimised Blogs",
      "500 Authority Backlinks",
      "30+ Target Keywords & Schema Markup",
      "GBP Management & Google Map Posts",
      "Weekly Reporting & Strategy Calls",
    ],
    order: 5,
    active: true,
  },
  {
    category: "seo-monthly",
    name: "Enterprise",
    subtitle: "Monthly SEO Retainer",
    ideal: "For multi-location & enterprise brands",
    basePrice: 30000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: false,
    badgeText: "",
    purposeParam: "SEO Monthly (Enterprise)",
    features: [
      "10 SEO-Optimised Blogs",
      "700 Premium Backlinks & PR",
      "40+ Target Keywords & Full AEO/GEO",
      "Dedicated Account Manager",
      "Competitor Tracking & Priority Support",
    ],
    order: 6,
    active: true,
  },
  {
    category: "ppc",
    name: "Essentials",
    subtitle: "Google Ads Management",
    ideal: "Great for testing paid search channels",
    basePrice: 10000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: false,
    badgeText: "",
    purposeParam: "Google Ads & PPC (Essentials)",
    features: [
      "Google Search Ads Setup",
      "Up to 2 Campaigns",
      "50 Keywords Targeting",
      "Ad Copy A/B Testing",
      "Monthly Reporting",
      "Landing Page Recommendations",
      "Negative Keyword Refinement",
      "Budget: Up to ₹30K Ad Spend",
    ],
    order: 7,
    active: true,
  },
  {
    category: "ppc",
    name: "Performance",
    subtitle: "Google Ads Management",
    ideal: "For businesses ready to scale conversions",
    basePrice: 18000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: true,
    badgeText: "Recommended",
    purposeParam: "Google Ads & PPC (Performance)",
    features: [
      "Google Search + Display Ads",
      "Up to 5 Campaigns",
      "150 Keywords Targeting",
      "Competitor Bid Analysis",
      "Conversion Tracking Setup",
      "Bi-Weekly Optimisation",
      "Remarketing Campaigns",
      "Custom Landing Pages",
      "Budget: Up to ₹80K Ad Spend",
    ],
    order: 8,
    active: true,
  },
  {
    category: "ppc",
    name: "Domination",
    subtitle: "Google Ads Management",
    ideal: "For market leaders & high-spend brands",
    basePrice: 30000,
    gstRate: 18,
    billingLabel: "/ month",
    recommended: false,
    badgeText: "",
    purposeParam: "Google Ads & PPC (Domination)",
    features: [
      "Full Google Ads Suite",
      "Unlimited Campaigns",
      "300+ Keywords Targeting",
      "Shopping & YouTube Ads",
      "Advanced Audience Targeting",
      "Weekly Optimisation & Calls",
      "Custom Dashboard Access",
      "Dedicated PPC Manager",
      "A/B Landing Page Testing",
      "Budget: Up to ₹2L Ad Spend",
    ],
    order: 9,
    active: true,
  },
  {
    category: "ugc",
    name: "Basic",
    subtitle: "UGC Video Package",
    ideal: "Test UGC creative for the first time",
    basePrice: 12000,
    gstRate: 18,
    billingLabel: "/ package",
    recommended: false,
    badgeText: "",
    purposeParam: "UGC Video Services (Basic)",
    features: [
      "2 UGC Videos (30–60 sec)",
      "1 Creator Sourced & Vetted",
      "Performance Script Writing",
      "1 Revision Round",
      "Vertical Format (Reels)",
      "Raw + Edited Files Delivered",
      "7–10 Day Turnaround",
    ],
    order: 10,
    active: true,
  },
  {
    category: "ugc",
    name: "Growth",
    subtitle: "UGC Video Package",
    ideal: "For brands running active Meta ad campaigns",
    basePrice: 22000,
    gstRate: 18,
    billingLabel: "/ package",
    recommended: true,
    badgeText: "Recommended",
    purposeParam: "UGC Video Services (Growth)",
    features: [
      "5 UGC Videos (30–90 sec)",
      "3 Creators Sourced & Vetted",
      "Hook-Optimised Scripting",
      "2 Revision Rounds",
      "A/B Hook Variations",
      "Ad-Ready Formats (Meta)",
      "Subtitle Overlay Included",
      "Monthly Content Calendar",
    ],
    order: 11,
    active: true,
  },
  {
    category: "ugc",
    name: "Scale",
    subtitle: "UGC Video Package",
    ideal: "For high-budget, volume-driven brands",
    basePrice: 40000,
    gstRate: 18,
    billingLabel: "/ package",
    recommended: false,
    badgeText: "",
    purposeParam: "UGC Video Services (Scale)",
    features: [
      "10 UGC Videos (30–120 sec)",
      "5+ Creators Sourced & Vetted",
      "Advanced Performance Scripts",
      "Unlimited Revisions",
      "Multi-Platform Formats",
      "Iterative Testing & Optimisation",
      "Dedicated Project Manager",
      "Priority Turnaround (7 days)",
      "Perpetual Usage Rights",
    ],
    order: 12,
    active: true,
  },
];

const FAQS = [
  {
    q: "What services does San Innovation provide?",
    a: "We offer comprehensive digital services including 1-Year AEO + GEO + SEO + Google Maps packages, Google Ads & PPC, UGC Video Creation, Website Development, Social Media Management, and Custom Digital Campaigns.",
    showOnHome: true,
    order: 1,
  },
  {
    q: "Where is San Innovation located?",
    a: "Our office is located in Ranchi, Jharkhand, India. We specialize in growing businesses both locally in Jharkhand and across national markets.",
    showOnHome: false,
    order: 2,
  },
  {
    q: "How do I pay for services online?",
    a: "You can securely pay online using our Razorpay payment gateway on the Pay Online page. We accept UPI, Credit/Debit cards, Net Banking, and Wallet transfers with itemized 18% GST receipts.",
    showOnHome: false,
    order: 3,
  },
  {
    q: "Is there any contract lock-in period?",
    a: "No, we offer flexible month-to-month contracts for our recurring campaigns. You can pause or modify your service package at any time with a 30-day notice.",
    showOnHome: true,
    order: 4,
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "Typically, SEO and Google Business Profile optimizations show early movement within 45–60 days, while competitive page-one rankings compound strongly within 90 to 120 days.",
    showOnHome: true,
    order: 5,
  },
  {
    q: "Are monthly campaign reports provided?",
    a: "Yes, we provide transparent, comprehensive monthly performance reports detailing click metrics, impressions, search positioning, conversions, and ROI analysis.",
    showOnHome: true,
    order: 6,
  },
  {
    q: "Do you manage Google Ads and Meta Ads campaigns?",
    a: "Yes, our certified experts manage search ads, display networks, YouTube video ads, and Instagram/Facebook social media marketing.",
    showOnHome: false,
    order: 7,
  },
  {
    q: "Can you design and optimize Google Business Profiles (GBP)?",
    a: "Yes, local search optimization (GBP setup, weekly posts, citation building, and our AI-Powered Google Review QR) is included in our Ranchi-first SEO packages.",
    showOnHome: false,
    order: 8,
  },
  {
    q: "What is UGC Video Service?",
    a: "User-Generated Content (UGC) videos are highly engaging, authentic video reviews and ads created by real creators to showcase your brand on Instagram Reels and YouTube.",
    showOnHome: false,
    order: 9,
  },
  {
    q: "Do you build responsive websites?",
    a: "Yes, we build secure, speed-optimized, and responsive custom websites complying with Google Core Web Vitals and SEO best practices—also bundled in our ₹28,000 + GST SEO + Website package.",
    showOnHome: false,
    order: 10,
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Absolutely. We offer compact starter monthly packages from ₹8,000 + 18% GST as well as our 1-Year SEO Package at ₹24,000 + 18% GST specifically structured for growing businesses.",
    showOnHome: true,
    order: 11,
  },
  {
    q: "How does San Innovation align websites with Google's EEAT guidelines?",
    a: "We structure pages with clear credentials, add expert bios, cite reliable references, and ensure secure data transmission (SSL/PCI compliance).",
    showOnHome: false,
    order: 12,
  },
  {
    q: "Are your services compliant with Razorpay's merchant regulations?",
    a: "Yes, our checkout system is SSL-encrypted and PCI-DSS compliant, adhering strictly to Razorpay's regulatory frameworks.",
    showOnHome: false,
    order: 13,
  },
  {
    q: "How do you handle project communications?",
    a: "Every client is assigned a dedicated account coordinator. We hold weekly or bi-weekly sync calls and communicate regularly via Email and WhatsApp.",
    showOnHome: false,
    order: 14,
  },
  {
    q: "What is GEO (Generative Engine Optimization)?",
    a: "GEO is the process of optimizing site structure and authority to be referenced in AI search tools like Google AI Overviews and ChatGPT.",
    showOnHome: true,
    order: 15,
  },
  {
    q: "Can I request custom digital campaigns?",
    a: "Yes, we formulate tailor-made digital strategies matching your business milestones, target audience, and ad budgets.",
    showOnHome: false,
    order: 16,
  },
  {
    q: "What happens if a payment fails?",
    a: "If your checkout fails, you will be notified immediately on screen so you can retry or verify with your bank.",
    showOnHome: false,
    order: 17,
  },
  {
    q: "Do you provide copywriting services?",
    a: "Yes, we write engaging, SEO-optimized copy for blogs, social media ads, landing pages, and email campaigns.",
    showOnHome: false,
    order: 18,
  },
  {
    q: "What metrics do you track for PPC?",
    a: "We track Click-Through-Rate (CTR), Cost-Per-Click (CPC), conversion rate, Quality Score, and overall return on ad spend (ROAS).",
    showOnHome: false,
    order: 19,
  },
  {
    q: "How do I get started with San Innovation?",
    a: "You can fill out the contact form on our Contact Us page, book online via Pay Online, or reach out directly via info@saninnovation.in.",
    showOnHome: false,
    order: 20,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "San Innovation transformed our online enquiries in Ranchi. Within four months of technical SEO and Google Business Profile optimization, our clinic calls tripled without increasing ad spend.",
    name: "Dr. Anurag Sinha",
    role: "Director, MedCare Diagnostics · Ranchi",
    order: 1,
  },
  {
    quote:
      "Unlike outside agencies that send confusing PDF reports, their team sits with us, tracks real cost-per-lead, and continuously improves our Google Ads ROAS. Truly transparent partners.",
    name: "Vikramaditya Mehta",
    role: "Founder, Horizon Coaching Institute · Bokaro",
    order: 2,
  },
  {
    quote:
      "Their UGC video scripts and Meta campaigns helped our retail brand reach younger buyers across Jamshedpur and Dhanbad. Our cost per acquisition dropped by 38% in sixty days.",
    name: "Priya Kumari",
    role: "Co-Founder, Veda Home Living · Jamshedpur",
    order: 3,
  },
  {
    quote:
      "From rebuilding our slow website to ranking on page one for regional industrial keywords, San Innovation delivered every milestone on time with zero lock-in pressure.",
    name: "Rajeshwar Prasad",
    role: "Managing Partner, Chotanagpur BuildTech · Ranchi",
    order: 4,
  },
];

const TEAM_MEMBERS = [
  {
    iconKey: "user",
    badgeIconKey: "google",
    name: "San Innovation Leadership",
    role: "Technical SEO & Growth Strategy",
    credential: "Google Partner Certified",
    bio: "Specializes in Technical SEO, Core Web Vitals architecture, E-E-A-T authority building, and multi-city search expansion across Jharkhand.",
    showOnHome: true,
    order: 1,
  },
  {
    iconKey: "bullseye",
    badgeIconKey: "facebook",
    name: "PPC & Paid Media Lead",
    role: "Google Ads & Meta Blueprint",
    credential: "Meta Blueprint & Search Certified",
    bio: "Manages high-intent Google Search, Display, and Meta ad funnels engineered to maximize ROAS and lower cost-per-lead.",
    showOnHome: true,
    order: 2,
  },
  {
    iconKey: "video",
    badgeIconKey: "video",
    name: "UGC & Creative Strategist",
    role: "Creator Storytelling & Reels",
    credential: "Short-Form Conversion Specialist",
    bio: "Leads creator vetting, scroll-stopping hook scripts, and iterative A/B creative testing for authentic brand trust.",
    showOnHome: true,
    order: 3,
  },
  {
    iconKey: "code",
    badgeIconKey: "code",
    name: "Web & Analytics Engineering",
    role: "Conversion Web Development",
    credential: "Core Web Vitals & Schema Specialist",
    bio: "Builds fast, mobile-first Next.js and responsive websites wired with clean conversion tracking and structured JSON-LD.",
    showOnHome: false,
    order: 4,
  },
];

async function run() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  const now = new Date();

  await db.collection("services").deleteMany({});
  await db.collection("services").insertMany(
    SERVICES.map((s) => ({
      ...s,
      ...calcGst(s.startingBasePrice, s.gstRate),
      createdAt: now,
      updatedAt: now,
    }))
  );

  await db.collection("pricing_plans").deleteMany({});
  await db.collection("pricing_plans").insertMany(
    PRICING_PLANS.map((p) => ({
      ...p,
      ...calcGst(p.basePrice, p.gstRate),
      createdAt: now,
      updatedAt: now,
    }))
  );

  await db.collection("faqs").deleteMany({});
  await db.collection("faqs").insertMany(
    FAQS.map((f) => ({ ...f, active: true, createdAt: now, updatedAt: now }))
  );

  await db.collection("testimonials").deleteMany({});
  await db.collection("testimonials").insertMany(
    TESTIMONIALS.map((t) => ({ ...t, active: true, createdAt: now, updatedAt: now }))
  );

  await db.collection("team_members").deleteMany({});
  await db.collection("team_members").insertMany(
    TEAM_MEMBERS.map((m) => ({ ...m, active: true, createdAt: now, updatedAt: now }))
  );

  console.log(
    JSON.stringify({
      services: SERVICES.length,
      pricing_plans: PRICING_PLANS.length,
      faqs: FAQS.length,
      testimonials: TESTIMONIALS.length,
      team_members: TEAM_MEMBERS.length,
    })
  );

  await client.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

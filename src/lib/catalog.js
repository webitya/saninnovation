import clientPromise from "@/lib/mongodb";

export function computeGstBreakdown(basePrice, gstRate = 18) {
  const base = Math.max(0, Math.round(Number(basePrice) || 0));
  const rate = Math.max(0, Number(gstRate) ?? 18);
  const gstAmount = Math.round((base * rate) / 100);
  const totalPrice = base + gstAmount;
  return { basePrice: base, gstRate: rate, gstAmount, totalPrice };
}

export const DEFAULT_SERVICES = [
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

export const DEFAULT_PLANS = [
  // SEO 1-Year Flagship Packages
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
  // SEO Monthly Retainers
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
  // Google Ads & PPC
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
  // UGC Video Services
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

let activeSeedPromise = null;

export async function seedCatalogToMongo({ resetExisting = false } = {}) {
  if (!resetExisting && activeSeedPromise) {
    return activeSeedPromise;
  }

  const runSeed = async () => {
    const client = await clientPromise;
    const db = client.db();
    const servicesCol = db.collection("services");
    const plansCol = db.collection("pricing_plans");

    const now = new Date();
    let servicesSeeded = 0;
    let plansSeeded = 0;

    if (resetExisting) {
      await servicesCol.deleteMany({});
      await plansCol.deleteMany({});
    }

    const existingServicesCount = await servicesCol.countDocuments();
    if (existingServicesCount === 0) {
      const ops = DEFAULT_SERVICES.map((s) => {
        const doc = {
          ...s,
          ...computeGstBreakdown(s.startingBasePrice, s.gstRate),
          createdAt: now,
          updatedAt: now,
        };
        return {
          updateOne: {
            filter: { slug: s.slug },
            update: { $setOnInsert: doc },
            upsert: true,
          },
        };
      });
      const res = await servicesCol.bulkWrite(ops, { ordered: false });
      servicesSeeded = res.upsertedCount || 0;
    }

    const existingPlansCount = await plansCol.countDocuments();
    if (existingPlansCount === 0) {
      const ops = DEFAULT_PLANS.map((p) => {
        const planSlug = `${p.category}-${p.name}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-");
        const doc = {
          ...p,
          planSlug,
          ...computeGstBreakdown(p.basePrice, p.gstRate),
          createdAt: now,
          updatedAt: now,
        };
        return {
          updateOne: {
            filter: { category: p.category, name: p.name },
            update: { $setOnInsert: doc },
            upsert: true,
          },
        };
      });
      const res = await plansCol.bulkWrite(ops, { ordered: false });
      plansSeeded = res.upsertedCount || 0;
    }

    return { servicesSeeded, plansSeeded };
  };

  if (resetExisting) {
    return runSeed();
  }

  activeSeedPromise = runSeed().finally(() => {
    activeSeedPromise = null;
  });
  return activeSeedPromise;
}

export async function getCatalogFromMongo({ includeInactive = false } = {}) {
  try {
    await seedCatalogToMongo({ resetExisting: false });
    const client = await clientPromise;
    const db = client.db();

    const filter = includeInactive ? {} : { active: { $ne: false } };

    const [servicesRaw, plansRaw] = await Promise.all([
      db.collection("services").find(filter).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("pricing_plans").find(filter).sort({ order: 1, createdAt: 1 }).toArray(),
    ]);

    const services = servicesRaw.map((s) => {
      const gst = computeGstBreakdown(s.startingBasePrice, s.gstRate ?? 18);
      return {
        ...s,
        _id: s._id.toString(),
        startingBasePrice: gst.basePrice,
        gstRate: gst.gstRate,
        gstAmount: gst.gstAmount,
        totalPrice: gst.totalPrice,
      };
    });

    const pricingPlans = plansRaw.map((p) => {
      const gst = computeGstBreakdown(p.basePrice, p.gstRate ?? 18);
      return {
        ...p,
        _id: p._id.toString(),
        basePrice: gst.basePrice,
        gstRate: gst.gstRate,
        gstAmount: gst.gstAmount,
        totalPrice: gst.totalPrice,
      };
    });

    return { services, pricingPlans };
  } catch (err) {
    console.error("Failed to fetch catalog from MongoDB:", err);
    return {
      services: DEFAULT_SERVICES.map((s, idx) => ({
        ...s,
        _id: `fallback-svc-${idx}`,
        ...computeGstBreakdown(s.startingBasePrice, s.gstRate),
      })),
      pricingPlans: DEFAULT_PLANS.map((p, idx) => ({
        ...p,
        _id: `fallback-plan-${idx}`,
        ...computeGstBreakdown(p.basePrice, p.gstRate),
      })),
    };
  }
}

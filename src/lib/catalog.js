import clientPromise from "@/lib/mongodb";

export function computeGstBreakdown(basePrice, gstRate = 18) {
  const base = Math.max(0, Math.round(Number(basePrice) || 0));
  const rate = Math.max(0, Number(gstRate) ?? 18);
  const gstAmount = Math.round((base * rate) / 100);
  const totalPrice = base + gstAmount;
  return { basePrice: base, gstRate: rate, gstAmount, totalPrice };
}

export async function getCatalogFromMongo({ includeInactive = false } = {}) {
  try {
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
    return { services: [], pricingPlans: [] };
  }
}

export async function getSiteContentFromMongo({ includeInactive = false } = {}) {
  try {
    const client = await clientPromise;
    const db = client.db();

    const filter = includeInactive ? {} : { active: { $ne: false } };

    const [faqsRaw, testimonialsRaw, teamRaw] = await Promise.all([
      db.collection("faqs").find(filter).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("testimonials").find(filter).sort({ order: 1, createdAt: 1 }).toArray(),
      db.collection("team_members").find(filter).sort({ order: 1, createdAt: 1 }).toArray(),
    ]);

    const serialize = (docs) =>
      docs.map((d) => ({
        ...d,
        _id: d._id.toString(),
      }));

    return {
      faqs: serialize(faqsRaw),
      testimonials: serialize(testimonialsRaw),
      teamMembers: serialize(teamRaw),
    };
  } catch (err) {
    console.error("Failed to fetch site content from MongoDB:", err);
    return { faqs: [], testimonials: [], teamMembers: [] };
  }
}

import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { computeGstBreakdown, getCatalogFromMongo } from "@/lib/catalog";

const DEFAULT_CATEGORY_LABELS = {
  "seo-annual": "SEO 1-Year Packages",
  "seo-monthly": "SEO Monthly Retainers",
  ppc: "Google Ads & PPC",
  ugc: "UGC Video Services",
};

function slugifyCategory(input) {
  return String(input || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

async function resolveServiceLink(db, serviceId) {
  if (!serviceId || typeof serviceId !== "string" || !ObjectId.isValid(serviceId)) {
    return { serviceId: null, serviceSlug: "", serviceTitle: "" };
  }
  const svc = await db.collection("services").findOne({ _id: new ObjectId(serviceId) });
  if (!svc) {
    return { serviceId: null, serviceSlug: "", serviceTitle: "" };
  }
  return {
    serviceId: svc._id.toString(),
    serviceSlug: svc.slug || "",
    serviceTitle: svc.title || "",
  };
}

export async function GET(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }
    const { pricingPlans } = await getCatalogFromMongo({ includeInactive: true });
    return NextResponse.json({ success: true, pricingPlans });
  } catch (error) {
    console.error("Admin Pricing GET error:", error);
    return NextResponse.json({ error: "Failed to fetch pricing plans" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const {
      category = "seo-annual",
      categoryLabel = "",
      serviceId = "",
      name,
      subtitle,
      ideal,
      basePrice,
      gstRate = 18,
      billingLabel = "",
      recommended = false,
      badgeText = "",
      purposeParam,
      features = [],
      order = 99,
      active = true,
    } = body;

    if (!name || basePrice === undefined) {
      return NextResponse.json(
        { error: "Plan name and basePrice are required." },
        { status: 400 }
      );
    }

    const cleanCategory = slugifyCategory(category || categoryLabel) || "seo-annual";
    const resolvedCategoryLabel =
      String(categoryLabel || "").trim() ||
      DEFAULT_CATEGORY_LABELS[cleanCategory] ||
      String(category || cleanCategory).trim();

    const gst = computeGstBreakdown(basePrice, gstRate);
    const now = new Date();

    const client = await clientPromise;
    const db = client.db();
    const serviceLink = await resolveServiceLink(db, serviceId);

    const doc = {
      category: cleanCategory,
      categoryLabel: resolvedCategoryLabel,
      ...serviceLink,
      name: name.trim(),
      subtitle: (subtitle || "").trim(),
      ideal: (ideal || "").trim(),
      basePrice: gst.basePrice,
      gstRate: gst.gstRate,
      gstAmount: gst.gstAmount,
      totalPrice: gst.totalPrice,
      billingLabel: (billingLabel || "").trim(),
      recommended: Boolean(recommended),
      badgeText: (badgeText || (recommended ? "Recommended" : "")).trim(),
      purposeParam: (purposeParam || name).trim(),
      features: Array.isArray(features)
        ? features.map((f) => String(f).trim()).filter(Boolean)
        : [],
      order: Number(order) || 99,
      active: Boolean(active),
      createdAt: now,
      updatedAt: now,
    };

    const res = await db.collection("pricing_plans").insertOne(doc);

    return NextResponse.json({
      success: true,
      plan: { ...doc, _id: res.insertedId.toString() },
    });
  } catch (error) {
    console.error("Admin Pricing POST error:", error);
    return NextResponse.json({ error: "Failed to create pricing plan" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const {
      id,
      category = "seo-annual",
      categoryLabel = "",
      serviceId = "",
      name,
      subtitle,
      ideal,
      basePrice,
      gstRate = 18,
      billingLabel = "",
      recommended = false,
      badgeText = "",
      purposeParam,
      features = [],
      order = 1,
      active = true,
    } = body;

    if (!id || !ObjectId.isValid(id) || !name) {
      return NextResponse.json({ error: "Valid plan ID and name are required." }, { status: 400 });
    }

    const cleanCategory = slugifyCategory(category || categoryLabel) || "seo-annual";
    const resolvedCategoryLabel =
      String(categoryLabel || "").trim() ||
      DEFAULT_CATEGORY_LABELS[cleanCategory] ||
      String(category || cleanCategory).trim();

    const gst = computeGstBreakdown(basePrice, gstRate);

    const client = await clientPromise;
    const db = client.db();
    const serviceLink = await resolveServiceLink(db, serviceId);

    const updateFields = {
      category: cleanCategory,
      categoryLabel: resolvedCategoryLabel,
      ...serviceLink,
      name: name.trim(),
      subtitle: (subtitle || "").trim(),
      ideal: (ideal || "").trim(),
      basePrice: gst.basePrice,
      gstRate: gst.gstRate,
      gstAmount: gst.gstAmount,
      totalPrice: gst.totalPrice,
      billingLabel: (billingLabel || "").trim(),
      recommended: Boolean(recommended),
      badgeText: (badgeText || (recommended ? "Recommended" : "")).trim(),
      purposeParam: (purposeParam || name).trim(),
      features: Array.isArray(features)
        ? features.map((f) => String(f).trim()).filter(Boolean)
        : [],
      order: Number(order) || 1,
      active: Boolean(active),
      updatedAt: new Date(),
    };

    const res = await db
      .collection("pricing_plans")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateFields });

    if (res.matchedCount === 0) {
      return NextResponse.json({ error: "Pricing plan not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      plan: { ...updateFields, _id: id },
    });
  } catch (error) {
    console.error("Admin Pricing PUT error:", error);
    return NextResponse.json({ error: "Failed to update pricing plan" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { id } = await request.json();
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Valid plan ID is required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const res = await db.collection("pricing_plans").deleteOne({ _id: new ObjectId(id) });

    if (res.deletedCount === 0) {
      return NextResponse.json({ error: "Pricing plan not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin Pricing DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete pricing plan" }, { status: 500 });
  }
}

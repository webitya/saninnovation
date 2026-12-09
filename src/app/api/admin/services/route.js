import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import {
  computeGstBreakdown,
  getCatalogFromMongo,
  seedCatalogToMongo,
} from "@/lib/catalog";

export async function GET(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }
    const { services } = await getCatalogFromMongo({ includeInactive: true });
    return NextResponse.json({ success: true, services });
  } catch (error) {
    console.error("Admin Services GET error:", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();

    if (body.action === "seed") {
      const result = await seedCatalogToMongo({ resetExisting: Boolean(body.resetExisting) });
      const { services, pricingPlans } = await getCatalogFromMongo({ includeInactive: true });
      return NextResponse.json({ success: true, ...result, services, pricingPlans });
    }

    const {
      title,
      slug,
      shortDesc,
      description,
      startingBasePrice,
      gstRate = 18,
      billingNote,
      href,
      iconKey = "search",
      points = [],
      showOnHome = true,
      showOnServicesHub = true,
      order = 99,
      active = true,
    } = body;

    if (!title || startingBasePrice === undefined) {
      return NextResponse.json(
        { error: "Title and startingBasePrice are required." },
        { status: 400 }
      );
    }

    const cleanSlug = (slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

    const gst = computeGstBreakdown(startingBasePrice, gstRate);
    const now = new Date();

    const doc = {
      slug: cleanSlug,
      title: title.trim(),
      shortDesc: (shortDesc || description || "").trim(),
      description: (description || shortDesc || "").trim(),
      startingBasePrice: gst.basePrice,
      gstRate: gst.gstRate,
      gstAmount: gst.gstAmount,
      totalPrice: gst.totalPrice,
      billingNote: (billingNote || "").trim(),
      href: (href || "/services").trim(),
      iconKey,
      points: Array.isArray(points)
        ? points.map((p) => String(p).trim()).filter(Boolean)
        : [],
      showOnHome: Boolean(showOnHome),
      showOnServicesHub: Boolean(showOnServicesHub),
      order: Number(order) || 99,
      active: Boolean(active),
      createdAt: now,
      updatedAt: now,
    };

    const client = await clientPromise;
    const db = client.db();
    const res = await db.collection("services").insertOne(doc);

    return NextResponse.json({
      success: true,
      service: { ...doc, _id: res.insertedId.toString() },
    });
  } catch (error) {
    console.error("Admin Services POST error:", error);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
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
      title,
      slug,
      shortDesc,
      description,
      startingBasePrice,
      gstRate = 18,
      billingNote,
      href,
      iconKey = "search",
      points = [],
      showOnHome = true,
      showOnServicesHub = true,
      order = 1,
      active = true,
    } = body;

    if (!id || !title) {
      return NextResponse.json({ error: "Service ID and title are required." }, { status: 400 });
    }

    const gst = computeGstBreakdown(startingBasePrice, gstRate);
    const updateFields = {
      slug: (slug || title)
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-"),
      title: title.trim(),
      shortDesc: (shortDesc || description || "").trim(),
      description: (description || shortDesc || "").trim(),
      startingBasePrice: gst.basePrice,
      gstRate: gst.gstRate,
      gstAmount: gst.gstAmount,
      totalPrice: gst.totalPrice,
      billingNote: (billingNote || "").trim(),
      href: (href || "/services").trim(),
      iconKey,
      points: Array.isArray(points)
        ? points.map((p) => String(p).trim()).filter(Boolean)
        : [],
      showOnHome: Boolean(showOnHome),
      showOnServicesHub: Boolean(showOnServicesHub),
      order: Number(order) || 1,
      active: Boolean(active),
      updatedAt: new Date(),
    };

    const client = await clientPromise;
    const db = client.db();
    const res = await db
      .collection("services")
      .updateOne({ _id: new ObjectId(id) }, { $set: updateFields });

    if (res.matchedCount === 0) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      service: { ...updateFields, _id: id },
    });
  } catch (error) {
    console.error("Admin Services PUT error:", error);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "Service ID is required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const res = await db.collection("services").deleteOne({ _id: new ObjectId(id) });

    if (res.deletedCount === 0) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin Services DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}

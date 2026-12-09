import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { getSiteContentFromMongo } from "@/lib/catalog";

const ALLOWED_COLLECTIONS = {
  faqs: "faqs",
  testimonials: "testimonials",
  team_members: "team_members",
};

export async function GET(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }
    const data = await getSiteContentFromMongo({ includeInactive: true });
    return NextResponse.json({ success: true, ...data });
  } catch (error) {
    console.error("Admin Site Content GET error:", error);
    return NextResponse.json({ error: "Failed to load site content" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const { type, item } = body;
    const colName = ALLOWED_COLLECTIONS[type];
    if (!colName || !item) {
      return NextResponse.json({ error: "Invalid content type or payload" }, { status: 400 });
    }

    const now = new Date();
    const doc = {
      ...item,
      order: Number(item.order) || 1,
      active: item.active !== false,
      createdAt: now,
      updatedAt: now,
    };
    delete doc._id;

    const client = await clientPromise;
    const db = client.db();
    const res = await db.collection(colName).insertOne(doc);

    return NextResponse.json({
      success: true,
      item: { ...doc, _id: res.insertedId.toString() },
    });
  } catch (error) {
    console.error("Admin Site Content POST error:", error);
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const { type, id, item } = body;
    const colName = ALLOWED_COLLECTIONS[type];
    if (!colName || !id || !item) {
      return NextResponse.json({ error: "Invalid content type, id, or payload" }, { status: 400 });
    }

    const updateFields = {
      ...item,
      order: Number(item.order) || 1,
      active: item.active !== false,
      updatedAt: new Date(),
    };
    delete updateFields._id;

    const client = await clientPromise;
    const db = client.db();
    const res = await db
      .collection(colName)
      .updateOne({ _id: new ObjectId(id) }, { $set: updateFields });

    if (res.matchedCount === 0) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      item: { ...updateFields, _id: id },
    });
  } catch (error) {
    console.error("Admin Site Content PUT error:", error);
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await request.json();
    const { type, id } = body;
    const colName = ALLOWED_COLLECTIONS[type];
    if (!colName || !id) {
      return NextResponse.json({ error: "Invalid content type or id" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const res = await db.collection(colName).deleteOne({ _id: new ObjectId(id) });

    if (res.deletedCount === 0) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin Site Content DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
  }
}

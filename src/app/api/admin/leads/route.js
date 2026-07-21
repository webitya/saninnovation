import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { decryptSession } from "@/lib/auth";
import { ObjectId } from "mongodb";

async function verifyAuth(request) {
  const sessionCookie = request.cookies.get("admin_session");
  if (!sessionCookie) return false;
  const payload = decryptSession(sessionCookie.value);
  if (!payload || !payload.username || Date.now() > payload.exp) return false;
  return true;
}

export async function GET(request) {
  try {
    if (!(await verifyAuth(request))) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();
    const leads = await db
      .collection("leads")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedLeads = leads.map(l => ({
      ...l,
      _id: l._id.toString(),
    }));

    return NextResponse.json({ success: true, leads: formattedLeads });
  } catch (error) {
    console.error("Leads API error:", error);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!(await verifyAuth(request))) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "Missing lead ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const result = await db.collection("leads").deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 1) {
      return NextResponse.json({ success: true, message: "Lead deleted successfully" });
    }

    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  } catch (error) {
    console.error("Delete Lead API error:", error);
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
  }
}

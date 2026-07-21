import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { decryptSession } from "@/lib/auth";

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
    const payments = await db
      .collection("payments")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedPayments = payments.map(p => ({
      ...p,
      _id: p._id.toString(),
    }));

    return NextResponse.json({ success: true, payments: formattedPayments });
  } catch (error) {
    console.error("Payments API error:", error);
    return NextResponse.json({ error: "Failed to fetch payments" }, { status: 500 });
  }
}

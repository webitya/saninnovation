import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { verifyAdminRequest } from "@/lib/adminAuth";

export async function GET(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();
    const payments = await db
      .collection("payments")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedPayments = payments.map((p) => {
      const amount = Number(p.amount) || 0;
      const hasExplicitGst = p.gstAmount !== undefined && p.baseAmount !== undefined;
      const baseAmount = hasExplicitGst ? Number(p.baseAmount) : Math.round(amount / 1.18);
      const gstAmount = hasExplicitGst ? Number(p.gstAmount) : amount - baseAmount;
      return {
        ...p,
        _id: p._id.toString(),
        amount,
        baseAmount,
        gstAmount,
        status: p.status || "success",
      };
    });

    const totalRevenue = formattedPayments.reduce((sum, p) => sum + (p.amount || 0), 0);

    return NextResponse.json({
      success: true,
      payments: formattedPayments,
      totalRevenue,
    });
  } catch (error) {
    console.error("Payments API error:", error);
    return NextResponse.json({ error: "Failed to fetch payments" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!verifyAdminRequest(request)) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "Missing payment ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const result = await db.collection("payments").deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 1) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Payment record not found" }, { status: 404 });
  } catch (error) {
    console.error("Delete Payment API error:", error);
    return NextResponse.json({ error: "Failed to delete payment record" }, { status: 500 });
  }
}

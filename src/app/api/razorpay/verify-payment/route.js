import { NextResponse } from "next/server";
import crypto from "crypto";
import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      name,
      email,
      phone,
      purpose,
      amount,
      baseAmount,
      gstAmount,
    } = body;

    if (
      typeof razorpay_order_id !== "string" ||
      typeof razorpay_payment_id !== "string" ||
      typeof razorpay_signature !== "string" ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        { error: "Missing required payment details (order_id, payment_id, signature)." },
        { status: 400 }
      );
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return NextResponse.json(
        { error: "Razorpay key secret not configured on server." },
        { status: 500 }
      );
    }

    const dataToSign = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(dataToSign)
      .digest("hex");

    const expectedBuf = Buffer.from(expectedSignature, "utf8");
    const receivedBuf = Buffer.from(razorpay_signature, "utf8");
    const isVerified =
      expectedBuf.length === receivedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, receivedBuf);

    if (isVerified) {
      try {
        const client = await clientPromise;
        const db = client.db();
        await db.collection("payments").insertOne({
          name: name || "Unknown Customer",
          email: email || "unknown@gmail.com",
          phone: phone || "9876543210",
          purpose: purpose || "Invoice Payment",
          amount: amount ? Number(amount) : 0,
          baseAmount: baseAmount ? Number(baseAmount) : amount ? Number(amount) : 0,
          gstAmount: gstAmount !== undefined ? Number(gstAmount) : 0,
          orderId: razorpay_order_id,
          paymentId: razorpay_payment_id,
          status: "success",
          createdAt: new Date(),
        });
      } catch (dbErr) {
        console.error("Failed to save transaction logs to MongoDB:", dbErr);
      }

      return NextResponse.json({
        success: true,
        message: "Payment verified successfully",
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
      });
    }

    return NextResponse.json(
      { success: false, error: "Payment verification failed. Invalid signature." },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error verifying Razorpay payment:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error during payment verification" },
      { status: 500 }
    );
  }
}

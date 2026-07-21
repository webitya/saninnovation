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
    } = body;

    // Validate that all required properties are present
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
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

    // Verify signature using crypto HMAC SHA256
    const dataToSign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(dataToSign)
      .digest("hex");

    const isVerified = expectedSignature === razorpay_signature;

    if (isVerified) {
      // Payment verified successfully
      console.log(`[RAZORPAY SUCCESS] Verified payment for Order ID: ${razorpay_order_id}, Payment ID: ${razorpay_payment_id}`);
      
      try {
        const client = await clientPromise;
        const db = client.db();
        await db.collection("payments").insertOne({
          name: name || "Unknown Customer",
          email: email || "unknown@gmail.com",
          phone: phone || "9876543210",
          purpose: purpose || "Invoice Payment",
          amount: amount ? Number(amount) : 0,
          orderId: razorpay_order_id,
          paymentId: razorpay_payment_id,
          status: "success",
          createdAt: new Date(),
        });
        console.log("[MONGODB PAYMENT SAVED] logged Razorpay transaction successfully.");
      } catch (dbErr) {
        console.error("Failed to save transaction logs to MongoDB:", dbErr);
      }

      return NextResponse.json({
        success: true,
        message: "Payment verified successfully",
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
      });
    } else {
      // Verification failed
      console.warn(`[RAZORPAY WARNING] Signature mismatch for Order ID: ${razorpay_order_id}`);
      
      return NextResponse.json(
        { success: false, error: "Payment verification failed. Invalid signature." },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Error verifying Razorpay payment:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error during payment verification" },
      { status: 500 }
    );
  }
}

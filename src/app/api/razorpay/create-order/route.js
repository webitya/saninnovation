import { NextResponse } from "next/server";
import Razorpay from "razorpay";

// Initialize Razorpay SDK with environment variables
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(request) {
  try {
    const body = await request.json();
    const { amount, purpose, customerName, customerEmail, customerPhone } = body;

    // Validate the amount is a valid positive number
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Invalid amount. Amount must be a positive number." },
        { status: 400 }
      );
    }

    // Convert amount to paise (Razorpay processes amounts in the smallest currency unit)
    const amountInPaise = Math.round(Number(amount) * 100);

    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `rcpt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      notes: {
        purpose: purpose || "General payment",
        customerName: customerName || "N/A",
        customerEmail: customerEmail || "N/A",
        customerPhone: customerPhone || "N/A",
      },
    };

    // Create the order on Razorpay
    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create Razorpay order" },
      { status: 500 }
    );
  }
}

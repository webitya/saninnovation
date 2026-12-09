import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay gateway credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const body = await request.json();
    const {
      amount,
      baseAmount,
      gstAmount,
      purpose,
      customerName,
      customerEmail,
      customerPhone,
    } = body;

    const numericAmount = Number(amount);
    if (!amount || Number.isNaN(numericAmount) || numericAmount < 1) {
      return NextResponse.json(
        { error: "Invalid amount. Minimum payable amount is ₹1." },
        { status: 400 }
      );
    }

    const amountInPaise = Math.round(numericAmount * 100);

    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `rcpt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      notes: {
        purpose: String(purpose || "General payment").slice(0, 200),
        baseAmount: baseAmount ? String(baseAmount) : String(numericAmount),
        gstAmount: gstAmount !== undefined ? String(gstAmount) : "0",
        customerName: String(customerName || "N/A").slice(0, 120),
        customerEmail: String(customerEmail || "N/A").slice(0, 120),
        customerPhone: String(customerPhone || "N/A").slice(0, 30),
      },
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    const errorMessage =
      error?.error?.description ||
      error?.message ||
      "Failed to create Razorpay order";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

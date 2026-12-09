import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, budget, message } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, phone)" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db();

    const newLead = {
      name,
      email,
      phone,
      service: service || "",
      budget: budget || "",
      message: message || "",
      status: "New",
      notes: "",
      createdAt: new Date(),
    };

    const result = await db.collection("leads").insertOne(newLead);

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully",
      leadId: result.insertedId,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Internal server error." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";

export async function GET(request) {
  try {
    const payload = getAdminSession(request);
    if (!payload) {
      return NextResponse.json({ authenticated: false, error: "Unauthorized session." }, { status: 401 });
    }

    return NextResponse.json({ authenticated: true, username: payload.username });
  } catch {
    return NextResponse.json({ authenticated: false, error: "Server error checking session." }, { status: 500 });
  }
}

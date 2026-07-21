import { NextResponse } from "next/server";
import { decryptSession } from "@/lib/auth";

export async function GET(request) {
  try {
    const sessionCookie = request.cookies.get("admin_session");
    if (!sessionCookie) {
      return NextResponse.json({ authenticated: false, error: "No session active." }, { status: 401 });
    }

    const payload = decryptSession(sessionCookie.value);
    if (!payload || !payload.username) {
      return NextResponse.json({ authenticated: false, error: "Invalid session." }, { status: 401 });
    }

    if (Date.now() > payload.exp) {
      return NextResponse.json({ authenticated: false, error: "Session expired." }, { status: 401 });
    }

    return NextResponse.json({ authenticated: true, username: payload.username });
  } catch (error) {
    console.error("Check auth API error:", error);
    return NextResponse.json({ authenticated: false, error: "Server error checking session." }, { status: 500 });
  }
}

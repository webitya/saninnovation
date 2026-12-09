import { NextResponse } from "next/server";
import { encryptSession } from "@/lib/auth";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const envUser = process.env.ADMIN_USERNAME;
    const envPass = process.env.ADMIN_PASSWORD;

    if (!envUser || !envPass) {
      return NextResponse.json(
        { error: "Server admin credentials not configured." },
        { status: 500 }
      );
    }

    if (username === envUser && password === envPass) {
      const exp = Date.now() + 24 * 60 * 60 * 1000;
      const token = encryptSession({ username, exp });

      const response = NextResponse.json({ success: true, message: "Logged in successfully" });
      
      const isHttps =
        request.headers.get("x-forwarded-proto") === "https" ||
        request.url.startsWith("https://");

      response.cookies.set({
        name: "admin_session",
        value: token,
        httpOnly: true,
        secure: isHttps,
        sameSite: "strict",
        path: "/",
        maxAge: 24 * 60 * 60,
      });

      return response;
    }

    return NextResponse.json(
      { error: "Invalid username or password" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Admin login API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

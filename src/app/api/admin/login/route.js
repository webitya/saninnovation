import { NextResponse } from "next/server";
import { encryptSession, safeEqual } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body || {};

    if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const envUser = process.env.ADMIN_USERNAME;
    const envPass = process.env.ADMIN_PASSWORD;

    if (!envUser || !envPass) {
      return NextResponse.json(
        { error: "Server admin credentials not configured." },
        { status: 500 }
      );
    }

    if (safeEqual(username, envUser) && safeEqual(password, envPass)) {
      const exp = Date.now() + 24 * 60 * 60 * 1000;
      const token = encryptSession({ username: envUser, exp });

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
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

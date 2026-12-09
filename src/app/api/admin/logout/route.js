import { NextResponse } from "next/server";

export async function POST(request) {
  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");

  const response = NextResponse.json({ success: true, message: "Logged out successfully" });
  response.cookies.set({
    name: "admin_session",
    value: "",
    httpOnly: true,
    secure: isHttps,
    sameSite: "strict",
    expires: new Date(0),
    path: "/",
  });
  return response;
}

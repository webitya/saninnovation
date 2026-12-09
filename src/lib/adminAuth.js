import { decryptSession, safeEqual } from "@/lib/auth";

if (typeof window !== "undefined") {
  throw new Error("Server-only adminAuth module cannot run in the browser.");
}

export function getAdminSession(request) {
  const sessionCookie = request.cookies.get("admin_session");
  if (!sessionCookie) return null;
  const payload = decryptSession(sessionCookie.value);
  const envUser = process.env.ADMIN_USERNAME;
  if (
    !payload ||
    !envUser ||
    typeof payload.username !== "string" ||
    !safeEqual(payload.username, envUser) ||
    typeof payload.exp !== "number" ||
    Date.now() > payload.exp
  ) {
    return null;
  }
  return payload;
}

export function verifyAdminRequest(request) {
  return Boolean(getAdminSession(request));
}

import { decryptSession } from "@/lib/auth";

export function verifyAdminRequest(request) {
  const sessionCookie = request.cookies.get("admin_session");
  if (!sessionCookie) return false;
  const payload = decryptSession(sessionCookie.value);
  if (!payload || !payload.username || Date.now() > payload.exp) return false;
  return true;
}

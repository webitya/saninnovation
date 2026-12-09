import crypto from "crypto";

if (typeof window !== "undefined") {
  throw new Error("Server-only auth module cannot run in the browser.");
}

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;
const TAG_LENGTH = 16;

function getKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET is missing or too short in environment variables.");
  }
  return crypto.createHash("sha256").update(secret).digest();
}

/**
 * Constant-time string comparison using fixed-length SHA-256 digests so
 * neither string length nor character prefixes leak via timing differences.
 */
export function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Encrypts a JSON payload into a secure string token.
 */
export function encryptSession(payload) {
  const key = getKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv, { authTagLength: TAG_LENGTH });

  const text = JSON.stringify(payload);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  const authTag = cipher.getAuthTag().toString("hex");

  return `${iv.toString("hex")}:${authTag}:${encrypted}`;
}

/**
 * Decrypts a secure token string back into a JSON payload.
 */
export function decryptSession(token) {
  try {
    if (!token || typeof token !== "string") return null;
    const key = getKey();
    const parts = token.split(":");
    if (parts.length !== 3) return null;

    const iv = Buffer.from(parts[0], "hex");
    const authTag = Buffer.from(parts[1], "hex");
    const encryptedText = parts[2];

    if (iv.length !== IV_LENGTH || authTag.length !== TAG_LENGTH || !encryptedText) {
      return null;
    }

    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv, { authTagLength: TAG_LENGTH });
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encryptedText, "hex", "utf8");
    decrypted += decipher.final("utf8");

    return JSON.parse(decrypted);
  } catch {
    return null;
  }
}

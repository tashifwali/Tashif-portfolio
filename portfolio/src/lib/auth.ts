import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-tashif-wali-portfolio";

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: { userId: string; username: string; role: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return null;
  }
}

/**
 * Extracts and verifies JWT from the Request's Cookie header
 */
export function getAdminUserFromRequest(req: Request) {
  const cookieHeader = req.headers.get("cookie") || "";
  const tokenCookie = cookieHeader
    .split(";")
    .find((c) => c.trim().startsWith("admin_token="));

  if (!tokenCookie) {
    return null;
  }

  const token = tokenCookie.split("=")[1];
  if (!token) {
    return null;
  }

  const decoded = verifyToken(token);
  if (decoded && typeof decoded === "object" && decoded.role === "admin") {
    return decoded;
  }

  return null;
}

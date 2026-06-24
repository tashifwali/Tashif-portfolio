import { NextResponse } from "next/server";
import { getAdminUserFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    
    if (!admin) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        username: admin.username,
        role: admin.role,
      },
    });
  } catch (error) {
    return NextResponse.json({ authenticated: false, error: "Authentication check failed" }, { status: 500 });
  }
}

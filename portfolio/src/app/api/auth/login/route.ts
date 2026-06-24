import { NextResponse } from "next/server";
import { countUsers, createUser, findUserByUsername } from "@/lib/dataStore";
import { verifyPassword, hashPassword, signToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    // Auto-seed admin user if user collection/file is empty
    const userCount = await countUsers();
    if (userCount === 0) {
      const defaultUsername = process.env.ADMIN_USERNAME || "admin";
      const defaultPassword = process.env.ADMIN_PASSWORD || "admin123";
      
      const passwordHash = await hashPassword(defaultPassword);
      await createUser({
        username: defaultUsername,
        passwordHash,
        role: "admin",
      });
      console.log(`Successfully seeded default admin user: ${defaultUsername}`);
    }

    // Find the user
    const user = await findUserByUsername(username);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Create JWT
    const token = signToken({
      userId: user._id.toString(),
      username: user.username,
      role: user.role,
    });

    // Set cookie response
    const response = NextResponse.json({
      success: true,
      user: {
        username: user.username,
        role: user.role,
      },
    });

    const isProduction = process.env.NODE_ENV === "production";
    response.headers.append(
      "Set-Cookie",
      `admin_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800; ${
        isProduction ? "Secure;" : ""
      }`
    );

    return response;
  } catch (error: any) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { findUserByUsername, updateUserCredentials } from "@/lib/dataStore";
import {
  getAdminUserFromRequest,
  verifyPassword,
  hashPassword,
  signToken,
} from "@/lib/auth";

export async function PUT(req: Request) {
  try {
    // Verify the user is authenticated
    const adminUser = getAdminUserFromRequest(req);
    if (!adminUser || typeof adminUser === "string") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { currentPassword, newUsername, newPassword } = await req.json();

    if (!currentPassword) {
      return NextResponse.json(
        { error: "Current password is required to make changes" },
        { status: 400 }
      );
    }

    if (!newUsername && !newPassword) {
      return NextResponse.json(
        { error: "Provide a new username or new password to update" },
        { status: 400 }
      );
    }

    // Find the current user and verify their current password
    const user = await findUserByUsername(
      (adminUser as { username: string }).username
    );
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const isPasswordValid = await verifyPassword(
      currentPassword,
      user.passwordHash
    );
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Current password is incorrect" },
        { status: 403 }
      );
    }

    // Check if the new username is already taken (by a different user)
    if (newUsername && newUsername !== user.username) {
      const existingUser = await findUserByUsername(newUsername);
      if (existingUser) {
        return NextResponse.json(
          { error: "Username is already taken" },
          { status: 409 }
        );
      }
    }

    // Build update payload
    const updateData: { username?: string; passwordHash?: string } = {};
    if (newUsername) {
      updateData.username = newUsername;
    }
    if (newPassword) {
      if (newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters" },
          { status: 400 }
        );
      }
      updateData.passwordHash = await hashPassword(newPassword);
    }

    // Update the user
    const updatedUser = await updateUserCredentials(
      user._id.toString(),
      updateData
    );
    if (!updatedUser) {
      return NextResponse.json(
        { error: "Failed to update credentials" },
        { status: 500 }
      );
    }

    // Re-issue a fresh JWT with the new username
    const finalUsername = newUsername || user.username;
    const token = signToken({
      userId: user._id.toString(),
      username: finalUsername,
      role: "admin",
    });

    const isProduction = process.env.NODE_ENV === "production";
    const response = NextResponse.json({
      success: true,
      message: "Credentials updated successfully",
      user: { username: finalUsername },
    });

    response.headers.append(
      "Set-Cookie",
      `admin_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800; ${
        isProduction ? "Secure;" : ""
      }`
    );

    return response;
  } catch (error: any) {
    console.error("Credentials Update Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

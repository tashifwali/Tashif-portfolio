import { NextResponse } from "next/server";
import { updateExperience, deleteExperience } from "@/lib/dataStore";
import { getAdminUserFromRequest } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = getAdminUserFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const data = await req.json();

    const exp = await updateExperience(id, data);
    if (!exp) {
      return NextResponse.json({ error: "Experience item not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, experience: exp });
  } catch (error: any) {
    console.error("PUT Experience Error:", error);
    return NextResponse.json({ error: "Failed to update experience" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = getAdminUserFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const exp = await deleteExperience(id);
    if (!exp) {
      return NextResponse.json({ error: "Experience item not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Experience deleted successfully" });
  } catch (error: any) {
    console.error("DELETE Experience Error:", error);
    return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 });
  }
}

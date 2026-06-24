import { NextResponse } from "next/server";
import { getExperiences, createExperience } from "@/lib/dataStore";
import { getAdminUserFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    let experiences = await getExperiences();
    if (!admin) {
      experiences = experiences.filter((e: any) => e.isActive !== false);
    }
    return NextResponse.json({ success: true, experiences });
  } catch (error: any) {
    console.error("GET Experience Error:", error);
    return NextResponse.json({ error: "Failed to fetch experiences" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { role, company, duration, description, iconType, order } = data;

    if (!role || !company || !duration || !description) {
      return NextResponse.json({ error: "Role, company, duration, and description are required" }, { status: 400 });
    }

    const exp = await createExperience({
      role,
      company,
      duration,
      description,
      iconType,
      order,
    });

    return NextResponse.json({ success: true, experience: exp });
  } catch (error: any) {
    console.error("POST Experience Error:", error);
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}

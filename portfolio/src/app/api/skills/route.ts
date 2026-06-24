import { NextResponse } from "next/server";
import { getSkills, createSkill } from "@/lib/dataStore";
import { getAdminUserFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    let skills = await getSkills();
    if (!admin) {
      skills = skills.filter((s: any) => s.isActive !== false);
    }
    return NextResponse.json({ success: true, skills });
  } catch (error: any) {
    console.error("GET Skills Error:", error);
    return NextResponse.json({ error: "Failed to fetch skills" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { name, category, proficiency, iconName } = data;

    if (!name || !category) {
      return NextResponse.json({ error: "Name and category are required" }, { status: 400 });
    }

    const skill = await createSkill({
      name,
      category,
      proficiency,
      iconName,
    });

    return NextResponse.json({ success: true, skill });
  } catch (error: any) {
    console.error("POST Skill Error:", error);
    return NextResponse.json({ error: "Failed to create skill" }, { status: 500 });
  }
}

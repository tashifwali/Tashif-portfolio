import { NextResponse } from "next/server";
import { getProjects, createProject } from "@/lib/dataStore";
import { getAdminUserFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    let projects = await getProjects();
    if (!admin) {
      projects = projects.filter((p: any) => p.isActive !== false);
    }
    return NextResponse.json({ success: true, projects });
  } catch (error: any) {
    console.error("GET Projects Error:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    const { title, description, technologies, githubUrl, liveUrl, imageUrl, featured, order } = data;

    if (!title || !description) {
      return NextResponse.json({ error: "Title and description are required" }, { status: 400 });
    }

    const project = await createProject({
      title,
      description,
      technologies,
      githubUrl,
      liveUrl,
      imageUrl,
      featured,
      order,
    });

    return NextResponse.json({ success: true, project });
  } catch (error: any) {
    console.error("POST Project Error:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

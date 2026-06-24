import { NextResponse } from "next/server";
import { getMessages, createMessage } from "@/lib/dataStore";
import { getAdminUserFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const admin = getAdminUserFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const messages = await getMessages();
    return NextResponse.json({ success: true, messages });
  } catch (error: any) {
    console.error("GET Messages Error:", error);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Name, email, subject, and message are required" },
        { status: 400 }
      );
    }

    const newMessage = await createMessage({
      name,
      email,
      subject,
      message,
    });

    // Mock sending email notification
    console.log(`[EMAIL NOTIFICATION MOCK]
To: Tashif Wali <${process.env.ADMIN_EMAIL || "tashif.wali@example.com"}>
From: ${name} <${email}>
Subject: [Portfolio Contact] ${subject}

Message:
${message}
---------------------------------------------`);

    return NextResponse.json({ success: true, message: newMessage });
  } catch (error: any) {
    console.error("POST Message Error:", error);
    return NextResponse.json({ error: "Failed to submit message" }, { status: 500 });
  }
}

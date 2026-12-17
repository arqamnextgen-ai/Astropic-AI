import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const announcementSchema = z.object({
  title: z.string().min(5),
  slug: z.string().min(3),
  version: z.string().min(2),
  summary: z.string().min(10),
  content: z.string().min(10),
  releaseType: z.enum(["major", "feature", "improvement", "security", "preview", "beta"]),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Access denied. Admin role required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const validated = announcementSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid announcement data." }, { status: 400 });
    }

    const created = await prisma.launchAnnouncement.create({
      data: {
        title: validated.data.title,
        slug: validated.data.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        version: validated.data.version,
        summary: validated.data.summary,
        content: validated.data.content,
        releaseType: validated.data.releaseType,
        status: "published",
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "ANNOUNCEMENT_PUBLISHED",
        resource: "LAUNCH_SYSTEM",
        details: `Published announcement "${created.title}" (${created.version})`,
      },
    });

    return NextResponse.json({ success: true, announcement: created }, { status: 201 });
  } catch (err) {
    console.error("Announcement creation error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const updateAnnouncementSchema = z.object({
  title: z.string().min(3).optional(),
  version: z.string().optional(),
  summary: z.string().min(5).optional(),
  content: z.string().min(5).optional(),
  releaseType: z.enum(["major", "feature", "improvement", "security", "preview", "beta", "deprecation"]).optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
});

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const validated = updateAnnouncementSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid update data." }, { status: 400 });
    }

    const updated = await prisma.launchAnnouncement.update({
      where: { id },
      data: validated.data,
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "ANNOUNCEMENT_UPDATED",
        resource: "LAUNCH_SYSTEM",
        details: `Announcement "${updated.title}" updated by admin`,
      },
    });

    return NextResponse.json({ success: true, announcement: updated });
  } catch (err) {
    console.error("Announcement update error:", err);
    return NextResponse.json({ error: "Failed to update announcement." }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
  }

  const { id } = await params;

  try {
    const existing = await prisma.launchAnnouncement.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Announcement not found." }, { status: 404 });
    }

    await prisma.launchAnnouncement.delete({ where: { id } });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "ANNOUNCEMENT_DELETED",
        resource: "LAUNCH_SYSTEM",
        details: `Announcement "${existing.title}" deleted by admin`,
      },
    });

    return NextResponse.json({ success: true, message: "Announcement deleted." });
  } catch (err) {
    console.error("Announcement delete error:", err);
    return NextResponse.json({ error: "Failed to delete announcement." }, { status: 500 });
  }
}

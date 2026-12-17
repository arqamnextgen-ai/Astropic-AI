import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const statusSchema = z.object({
  status: z.enum(["pending", "approved", "waitlisted"]),
  adminNotes: z.string().optional(),
});

export async function PATCH(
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
    const validated = statusSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    const updated = await prisma.earlyAccessRequest.update({
      where: { id },
      data: {
        status: validated.data.status,
        adminNotes: validated.data.adminNotes,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "EARLY_ACCESS_STATUS_UPDATED",
        resource: "EARLY_ACCESS",
        details: `Early access application from ${updated.email} updated to "${updated.status}"`,
      },
    });

    return NextResponse.json({ success: true, earlyAccess: updated });
  } catch (err) {
    console.error("Update early access status error:", err);
    return NextResponse.json({ error: "Failed to update early access application." }, { status: 500 });
  }
}

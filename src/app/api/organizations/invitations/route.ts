import { NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const inviteSchema = z.object({
  email: z.string().email(),
  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
});

export async function GET() {
  const session = await getSession();
  if (!session || !session.organizationId) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  const invitations = await prisma.organizationInvitation.findMany({
    where: { organizationId: session.organizationId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ invitations });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || !session.organizationId) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  // Check that caller is OWNER or ADMIN
  const membership = await prisma.organizationMembership.findUnique({
    where: {
      userId_organizationId: {
        userId: session.userId,
        organizationId: session.organizationId,
      },
    },
  });

  if (!membership || (membership.role !== "OWNER" && membership.role !== "ADMIN")) {
    return NextResponse.json(
      { error: "Insufficient permissions. Only organization owners and admins can issue invitations." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const validated = inviteSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid invitation email." }, { status: 400 });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const invite = await prisma.organizationInvitation.create({
      data: {
        organizationId: session.organizationId,
        email: validated.data.email.toLowerCase(),
        role: validated.data.role,
        token,
        status: "pending",
        expiresAt,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        organizationId: session.organizationId,
        action: "INVITATION_ISSUED",
        resource: "ORGANIZATION_TEAM",
        details: `Invitation issued to ${invite.email} with role "${invite.role}"`,
      },
    });

    return NextResponse.json({ success: true, invitation: invite }, { status: 201 });
  } catch (err) {
    console.error("Invitation error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

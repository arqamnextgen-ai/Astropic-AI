import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || !session.organizationId) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  const { id } = await params;

  try {
    const invite = await prisma.organizationInvitation.findUnique({ where: { id } });
    if (!invite || invite.organizationId !== session.organizationId) {
      return NextResponse.json({ error: "Invitation not found." }, { status: 404 });
    }

    await prisma.organizationInvitation.update({
      where: { id },
      data: { status: "revoked" },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        organizationId: session.organizationId,
        action: "INVITATION_REVOKED",
        resource: "ORGANIZATION_TEAM",
        details: `Invitation for ${invite.email} was revoked`,
      },
    });

    return NextResponse.json({ success: true, message: "Invitation revoked." });
  } catch (err) {
    console.error("Revoke invitation error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

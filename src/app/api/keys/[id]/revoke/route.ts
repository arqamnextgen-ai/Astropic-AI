import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || !session.organizationId) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  const { id } = await params;

  try {
    const existing = await prisma.aPIKey.findUnique({
      where: { id },
    });

    if (!existing || existing.organizationId !== session.organizationId) {
      return NextResponse.json({ error: "Key not found." }, { status: 404 });
    }

    await prisma.aPIKey.update({
      where: { id },
      data: { revoked: true },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        organizationId: session.organizationId,
        action: "API_KEY_REVOKED",
        resource: "API_KEY",
        details: `Key ${existing.name} (${existing.keyPrefix}...) revoked`,
      },
    });

    return NextResponse.json({ success: true, message: "Key revoked successfully." });
  } catch (err) {
    console.error("Key revocation error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

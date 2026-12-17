import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { generateApiKey } from "@/lib/security";

const createKeySchema = z.object({
  name: z.string().min(2).max(50),
  scopes: z.string().default("read,write,aurix.execute"),
  environment: z.enum(["live", "test"]).default("live"),
});

export async function GET() {
  const session = await getSession();
  if (!session || !session.organizationId) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  const keys = await prisma.aPIKey.findMany({
    where: { organizationId: session.organizationId },
    select: {
      id: true,
      name: true,
      keyPrefix: true,
      scopes: true,
      revoked: true,
      createdAt: true,
      lastUsedAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ keys });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || !session.organizationId) {
    return NextResponse.json({ error: "Unauthorized session." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validated = createKeySchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid key creation options." }, { status: 400 });
    }

    const { rawKey, keyPrefix, keyHash } = generateApiKey(validated.data.environment);

    const record = await prisma.aPIKey.create({
      data: {
        organizationId: session.organizationId,
        name: validated.data.name,
        keyPrefix,
        keyHash,
        scopes: validated.data.scopes,
      },
    });

    // Record audit log
    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        organizationId: session.organizationId,
        action: "API_KEY_CREATED",
        resource: "API_KEY",
        details: `Key ${record.name} (${record.keyPrefix}...) generated with scopes [${record.scopes}]`,
      },
    });

    return NextResponse.json({
      success: true,
      key: {
        id: record.id,
        name: record.name,
        keyPrefix: record.keyPrefix,
        rawKey, // Returned exactly once upon generation!
      },
    });
  } catch (err) {
    console.error("API key creation error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

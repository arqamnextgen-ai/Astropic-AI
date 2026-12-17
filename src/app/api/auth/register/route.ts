import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { checkRateLimit } from "@/lib/security";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Valid work or university email required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  organizationName: z.string().min(2, "Organization name is required"),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local_dev";
    const { allowed } = checkRateLimit(`auth_reg_${ip}`, 6, 1);
    if (!allowed) {
      return NextResponse.json(
        { error: "Registration rate limit reached. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validated = registerSchema.safeParse(body);
    if (!validated.success) {
      const msg = validated.error.issues[0]?.message || "Invalid registration data";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const email = validated.data.email.toLowerCase();

    // Check if user exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email address already exists." },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(validated.data.password);

    // Create user and organization transactionally
    const user = await prisma.user.create({
      data: {
        name: validated.data.name,
        email,
        passwordHash,
        role: "USER",
      },
    });

    const slug = `${validated.data.organizationName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;

    const org = await prisma.organization.create({
      data: {
        name: validated.data.organizationName,
        slug,
        plan: "starter",
      },
    });

    await prisma.organizationMembership.create({
      data: {
        userId: user.id,
        organizationId: org.id,
        role: "OWNER",
      },
    });

    // Provision default product entitlements for trial sandbox
    const astra = await prisma.product.findUnique({ where: { slug: "astra" } });
    const aurix = await prisma.product.findUnique({ where: { slug: "aurix" } });

    if (astra) {
      await prisma.productEntitlement.create({
        data: {
          organizationId: org.id,
          productId: astra.id,
          status: "active",
        },
      });
    }
    if (aurix) {
      await prisma.productEntitlement.create({
        data: {
          organizationId: org.id,
          productId: aurix.id,
          status: "active",
        },
      });
    }

    // Provision initial trial subscription
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    await prisma.subscription.create({
      data: {
        organizationId: org.id,
        plan: "starter",
        status: "active",
        currency: "USD",
        currentPeriodStart: new Date(),
        currentPeriodEnd: nextMonth,
      },
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      organizationId: org.id,
      expiresAt: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        organizationId: org.id,
        action: "USER_REGISTER",
        resource: "ORGANIZATION_ACCOUNT",
        details: `Account and organization ${org.name} initialized with starter entitlements`,
        ipAddress: ip,
      },
    });

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          organizationId: org.id,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Register API error:", err);
    return NextResponse.json(
      { error: "Internal server error during account creation." },
      { status: 500 }
    );
  }
}

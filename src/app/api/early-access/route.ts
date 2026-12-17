import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/security";

const earlyAccessSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please provide a valid email address"),
  organization: z.string().min(2, "Organization name is required").max(100),
  productInterest: z.string().min(2, "Product interest is required").max(100),
  useCase: z.string().min(10, "Please describe your intended use case").max(1000),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local_dev";
    const { allowed } = checkRateLimit(`early_access_${ip}`, 10, 1);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validated = earlyAccessSchema.safeParse(body);

    if (!validated.success) {
      const firstError = validated.error.issues[0]?.message || "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const record = await prisma.earlyAccessRequest.create({
      data: {
        name: validated.data.name,
        email: validated.data.email.toLowerCase(),
        organization: validated.data.organization,
        productInterest: validated.data.productInterest,
        useCase: validated.data.useCase,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Early access application recorded successfully.",
        id: record.id,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Early access registration error:", err);
    return NextResponse.json(
      { error: "Internal server error processing registration." },
      { status: 500 }
    );
  }
}

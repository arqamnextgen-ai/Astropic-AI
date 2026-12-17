import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/security";

const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local_dev";
    const { allowed } = checkRateLimit(`newsletter_${ip}`, 10, 1);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validated = newsletterSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const email = validated.data.email.toLowerCase();

    // Upsert subscriber
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { status: "active" },
      create: { email, status: "active" },
    });

    return NextResponse.json({
      success: true,
      message: "Subscribed to engineering releases and updates.",
    });
  } catch (err: any) {
    console.error("Newsletter subscription error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

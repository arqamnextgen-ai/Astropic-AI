import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/security";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Valid work or university email required"),
  company: z.string().max(100).optional().nullable(),
  inquiryType: z.enum([
    "sales",
    "support",
    "partnership",
    "research",
    "developer",
    "media",
    "general",
  ]),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local_dev";
    const { allowed } = checkRateLimit(`contact_${ip}`, 8, 1);
    if (!allowed) {
      return NextResponse.json(
        { error: "Submission rate limit reached. Please wait a minute before retrying." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validated = contactSchema.safeParse(body);

    if (!validated.success) {
      const firstIssue = validated.error.issues[0]?.message || "Invalid input";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const record = await prisma.contactSubmission.create({
      data: {
        name: validated.data.name,
        email: validated.data.email.toLowerCase(),
        company: validated.data.company || null,
        inquiryType: validated.data.inquiryType,
        message: validated.data.message,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been logged securely and forwarded to the relevant department.",
        id: record.id,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Contact API submission error:", err);
    return NextResponse.json(
      { error: "Internal server error submitting contact message." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(2, "Slug must be at least 2 characters"),
  tagline: z.string().default(""),
  shortDescription: z.string().min(10, "Short description required"),
  longDescription: z.string().default(""),
  category: z.string().min(2, "Category is required"),
  status: z.enum([
    "concept",
    "in-development",
    "private-beta",
    "public-beta",
    "available",
    "deprecated",
  ]),
  statusBadge: z.string().default("Beta Access"),
  version: z.string().min(1, "Version is required"),
  docsUrl: z.string().optional().nullable(),
  pricingUrl: z.string().optional().nullable(),
  launchDate: z.string().optional().nullable(),
  highlights: z.array(z.string()).optional(),
  features: z.array(z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(["live", "preview", "planned"]),
  })).optional(),
  metrics: z.array(z.object({
    label: z.string(),
    value: z.string(),
  })).optional(),
});

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
  }

  const products = await prisma.product.findMany({
    include: {
      releaseNotes: true,
      _count: {
        select: { entitlements: true, announcements: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const validated = productSchema.safeParse(body);
    if (!validated.success) {
      const msg = validated.error.issues[0]?.message || "Invalid product data";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const slug = validated.data.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "A product with this slug already exists." }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        slug,
        name: validated.data.name,
        tagline: validated.data.tagline || "",
        shortDescription: validated.data.shortDescription,
        longDescription: validated.data.longDescription || validated.data.shortDescription,
        category: validated.data.category,
        status: validated.data.status,
        statusBadge: validated.data.statusBadge,
        version: validated.data.version,
        docsUrl: validated.data.docsUrl || `/developers/docs/${slug}`,
        pricingUrl: validated.data.pricingUrl || `/pricing?product=${slug}`,
        launchDate: validated.data.launchDate || "TBA",
        highlights: validated.data.highlights ? JSON.stringify(validated.data.highlights) : "[]",
        features: validated.data.features ? JSON.stringify(validated.data.features) : "[]",
        metrics: validated.data.metrics ? JSON.stringify(validated.data.metrics) : "[]",
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "PRODUCT_CREATED",
        resource: "PRODUCT_CATALOGUE",
        details: `Product "${product.name}" (${product.slug}) added to catalogue by admin`,
      },
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (err: any) {
    console.error("Create product error:", err);
    return NextResponse.json({ error: "Internal server error creating product." }, { status: 500 });
  }
}

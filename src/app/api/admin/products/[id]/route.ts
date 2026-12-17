import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const updateProductSchema = z.object({
  name: z.string().min(2).optional(),
  tagline: z.string().optional(),
  shortDescription: z.string().min(5).optional(),
  longDescription: z.string().optional(),
  category: z.string().optional(),
  status: z.enum([
    "concept",
    "in-development",
    "private-beta",
    "public-beta",
    "available",
    "deprecated",
  ]).optional(),
  statusBadge: z.string().optional(),
  version: z.string().optional(),
  docsUrl: z.string().optional().nullable(),
  pricingUrl: z.string().optional().nullable(),
  launchDate: z.string().optional().nullable(),
});

export async function PUT(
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
    const validated = updateProductSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid product update payload." }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id },
      data: validated.data,
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "PRODUCT_UPDATED",
        resource: "PRODUCT_CATALOGUE",
        details: `Product "${updated.name}" (${updated.slug}) updated by admin`,
      },
    });

    return NextResponse.json({ success: true, product: updated });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
  }

  const { id } = await params;

  try {
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    await prisma.product.delete({ where: { id } });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        action: "PRODUCT_DELETED",
        resource: "PRODUCT_CATALOGUE",
        details: `Product "${existing.name}" (${existing.slug}) deleted from catalogue by admin`,
      },
    });

    return NextResponse.json({ success: true, message: `Product ${existing.name} removed.` });
  } catch (err) {
    console.error("Delete product error:", err);
    return NextResponse.json({ error: "Failed to delete product." }, { status: 500 });
  }
}

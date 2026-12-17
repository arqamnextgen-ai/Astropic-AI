import crypto from "crypto";
import { prisma } from "./prisma";

const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || process.env.SESSION_SECRET || "astropic_dev_webhook_signing_secret_32chars";

/**
 * Verify cryptographic webhook signature using HMAC SHA-256
 */
export function verifyWebhookSignature(
  rawBody: string,
  signatureHeader: string | null
): boolean {
  if (!signatureHeader) return false;

  try {
    // Support standard Stripe v1 signature format: "t=12345,v1=abcdef..." or raw hex
    let signature = signatureHeader;
    let timestamp = "";

    if (signatureHeader.includes("t=") && signatureHeader.includes("v1=")) {
      const parts = signatureHeader.split(",");
      for (const part of parts) {
        if (part.startsWith("t=")) timestamp = part.slice(2);
        if (part.startsWith("v1=")) signature = part.slice(3);
      }
      const payloadToSign = `${timestamp}.${rawBody}`;
      const expectedSig = crypto
        .createHmac("sha256", WEBHOOK_SECRET)
        .update(payloadToSign)
        .digest("hex");

      const sigBuf = Buffer.from(signature);
      const expectedBuf = Buffer.from(expectedSig);
      if (sigBuf.length !== expectedBuf.length) return false;
      return crypto.timingSafeEqual(sigBuf, expectedBuf);
    }

    // Direct HMAC signature format
    const expectedSig = crypto
      .createHmac("sha256", WEBHOOK_SECRET)
      .update(rawBody)
      .digest("hex");

    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expectedBuf);
  } catch {
    return false;
  }
}

/**
 * Idempotently process billing webhook events
 */
export async function processBillingWebhookEvent(event: {
  id: string;
  type: string;
  data: {
    organizationId?: string;
    customerId?: string;
    subscriptionId?: string;
    plan?: string;
    amount?: number;
    currency?: string;
    status?: string;
    invoiceNumber?: string;
  };
}): Promise<{ processed: boolean; message: string }> {
  // 1. Idempotency Check: verify if eventId was already recorded
  const existingEvent = await prisma.billingEvent.findUnique({
    where: { eventId: event.id },
  });

  if (existingEvent) {
    return {
      processed: false,
      message: `Event ${event.id} was already processed previously (Idempotent ignore).`,
    };
  }

  const orgId = event.data.organizationId;
  const org = orgId
    ? await prisma.organization.findUnique({ where: { id: orgId } })
    : null;

  // 2. State Mutation based on Event Type
  if (event.type === "invoice.paid" || event.type === "invoice.payment_succeeded") {
    if (orgId) {
      // Create immutable invoice record
      const invoiceNumber = event.data.invoiceNumber || `INV-${Date.now().toString().slice(-6)}`;
      await prisma.invoiceRecord.create({
        data: {
          organizationId: orgId,
          invoiceNumber,
          amount: event.data.amount || 2900,
          currency: event.data.currency || "USD",
          status: "paid",
          paidAt: new Date(),
        },
      });

      // Update subscription status to active and extend period
      const nextMonth = new Date();
      nextMonth.setMonth(nextMonth.getMonth() + 1);

      await prisma.subscription.updateMany({
        where: { organizationId: orgId },
        data: {
          status: "active",
          currentPeriodEnd: nextMonth,
        },
      });

      await prisma.auditLog.create({
        data: {
          organizationId: orgId,
          action: "INVOICE_PAID",
          resource: "BILLING_SYSTEM",
          details: `Invoice ${invoiceNumber} marked paid via verified webhook.`,
        },
      });
    }
  } else if (event.type === "customer.subscription.updated") {
    if (orgId && event.data.plan) {
      await prisma.organization.update({
        where: { id: orgId },
        data: { plan: event.data.plan },
      });

      await prisma.subscription.updateMany({
        where: { organizationId: orgId },
        data: {
          plan: event.data.plan,
          status: event.data.status || "active",
        },
      });

      await prisma.auditLog.create({
        data: {
          organizationId: orgId,
          action: "SUBSCRIPTION_UPDATED",
          resource: "BILLING_SYSTEM",
          details: `Subscription plan updated to ${event.data.plan}.`,
        },
      });
    }
  } else if (event.type === "customer.subscription.deleted") {
    if (orgId) {
      await prisma.subscription.updateMany({
        where: { organizationId: orgId },
        data: { status: "canceled" },
      });

      await prisma.organization.update({
        where: { id: orgId },
        data: { plan: "starter" },
      });

      await prisma.auditLog.create({
        data: {
          organizationId: orgId,
          action: "SUBSCRIPTION_CANCELED",
          resource: "BILLING_SYSTEM",
          details: "Subscription canceled; reverted to Starter tier.",
        },
      });
    }
  }

  // 3. Record event in database for idempotency history
  await prisma.billingEvent.create({
    data: {
      eventId: event.id,
      eventType: event.type,
      organizationId: orgId || null,
      provider: "stripe",
      status: "processed",
      payload: JSON.stringify(event.data),
    },
  });

  return {
    processed: true,
    message: `Event ${event.id} (${event.type}) successfully verified and processed.`,
  };
}

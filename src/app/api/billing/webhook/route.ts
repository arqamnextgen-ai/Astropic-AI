import { NextResponse } from "next/server";
import { verifyWebhookSignature, processBillingWebhookEvent } from "@/lib/billing";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature =
      req.headers.get("stripe-signature") ||
      req.headers.get("x-astropic-signature") ||
      req.headers.get("x-webhook-signature");

    // Strictly verify cryptographic signature
    const isValid = verifyWebhookSignature(rawBody, signature);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid webhook signature. Request rejected." },
        { status: 400 }
      );
    }

    const event = JSON.parse(rawBody);
    if (!event.id || !event.type) {
      return NextResponse.json(
        { error: "Malformed webhook payload. Missing event id or type." },
        { status: 400 }
      );
    }

    // Process event idempotently
    const result = await processBillingWebhookEvent(event);

    return NextResponse.json({
      success: true,
      processed: result.processed,
      message: result.message,
    });
  } catch (err: any) {
    console.error("Billing webhook processing error:", err);
    return NextResponse.json(
      { error: "Internal server error during webhook processing." },
      { status: 500 }
    );
  }
}

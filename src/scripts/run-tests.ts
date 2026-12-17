import assert from "assert";
import crypto from "crypto";
import { BRAND_CONFIG } from "../config/brand";
import { createSignedToken, verifySignedToken, hashPassword, verifyPassword } from "../lib/auth";
import { generateApiKey, hashApiKey, checkRateLimit } from "../lib/security";
import { verifyWebhookSignature, processBillingWebhookEvent } from "../lib/billing";
import { prisma } from "../lib/prisma";

async function runTestSuite() {
  console.log("=== STARTING ASTROPIC ENTERPRISE TEST SUITE ===\n");

  // TEST 1: Brand Configuration Integrity
  console.log("[TEST 1] Verifying Central Brand & Product Configuration...");
  assert.strictEqual(BRAND_CONFIG.company.name, "ASTROPIC", "Public brand name must be ASTROPIC");
  assert.strictEqual(BRAND_CONFIG.company.parentName, "ASTROPIC AI", "Parent entity must be ASTROPIC AI");
  assert.strictEqual(BRAND_CONFIG.company.descriptor, "AI & Advanced Technology", "Descriptor must be AI & Advanced Technology");
  assert.strictEqual(BRAND_CONFIG.company.tagline, "Intelligence. Engineered for Impact.", "Tagline must match specification");
  assert(BRAND_CONFIG.products.length >= 2, "Must contain at least ASTRA and AURIX");
  const astra = BRAND_CONFIG.products.find((p) => p.id === "astra");
  const aurix = BRAND_CONFIG.products.find((p) => p.id === "aurix");
  assert(astra, "ASTRA must be configured");
  assert(aurix, "AURIX must be configured");
  assert.strictEqual(astra.positioning, "University Intelligence & Automation");
  assert.strictEqual(astra.tagline, "Intelligence for Every Campus.");
  assert.strictEqual(aurix.positioning, "Autonomous AI & Intelligent Execution");
  assert.strictEqual(aurix.tagline, "From Goals to Execution.");
  assert.strictEqual(BRAND_CONFIG.domains.isPlaceholder, true, "Domains must be configurable placeholders");
  assert(BRAND_CONFIG.pricingTiers.length === 4, "Must define Starter, Pro, Business, Enterprise pricing tiers");
  console.log("  ✔ Brand & Products configuration validated successfully.\n");

  // TEST 2: Cryptographic Auth Token Signatures
  console.log("[TEST 2] Verifying HMAC Session Token Signatures & Tamper-Resistance...");
  const samplePayload = {
    userId: "usr_123",
    email: "engineer@astropic.ai",
    name: "Lead Systems Architect",
    role: "ADMIN",
    organizationId: "org_456",
    expiresAt: Math.floor(Date.now() / 1000) + 3600,
  };
  const token = createSignedToken(samplePayload);
  assert(token.includes("."), "Token must be dot-separated payload and signature");

  const verified = verifySignedToken(token);
  assert(verified, "Valid token must verify");
  assert.strictEqual(verified.email, samplePayload.email);
  assert.strictEqual(verified.role, "ADMIN");

  // Tamper test: modify payload bytes
  const parts = token.split(".");
  const tamperedPayload = "A" + parts[0].slice(1);
  const tamperedToken = `${tamperedPayload}.${parts[1]}`;
  const tamperedResult = verifySignedToken(tamperedToken);
  assert.strictEqual(tamperedResult, null, "Tampered token MUST be rejected");

  // Tamper test: modify signature
  const tamperedSigToken = `${parts[0]}.invalidSignature12345`;
  assert.strictEqual(verifySignedToken(tamperedSigToken), null, "Tampered signature MUST be rejected");

  // Expired token test
  const expiredPayload = { ...samplePayload, expiresAt: Math.floor(Date.now() / 1000) - 10 };
  const expiredToken = createSignedToken(expiredPayload);
  assert.strictEqual(verifySignedToken(expiredToken), null, "Expired token MUST be rejected");
  console.log("  ✔ Session signatures, tampering detection, and expiry checks passed.\n");

  // TEST 3: Password Hashing with Bcrypt
  console.log("[TEST 3] Verifying Password Hashing & Timing Verification...");
  const rawPw = "SuperSecretPassword2026!";
  const hash = await hashPassword(rawPw);
  assert(hash.startsWith("$2"), "Hash must be valid bcrypt hash");
  const isMatch = await verifyPassword(rawPw, hash);
  assert(isMatch === true, "Valid password must verify");
  const isWrong = await verifyPassword("WrongPassword", hash);
  assert(isWrong === false, "Wrong password must fail");
  console.log("  ✔ Bcrypt hashing & verification passed.\n");

  // TEST 4: API Key Generation & SHA-256 Hashing
  console.log("[TEST 4] Verifying Scoped API Key Generation & Hashed Storage...");
  const { rawKey, keyPrefix, keyHash } = generateApiKey("live");
  assert(rawKey.startsWith("ast_live_"), "Raw key must have ast_live_ prefix");
  assert.strictEqual(keyPrefix, rawKey.slice(0, 14), "Prefix must match first 14 chars");
  const reHash = hashApiKey(rawKey);
  assert.strictEqual(reHash, keyHash, "SHA-256 hash must be deterministic");
  assert.notStrictEqual(rawKey, keyHash, "Raw key must never equal hash");
  console.log("  ✔ Scoped API key generation & SHA-256 hashing passed.\n");

  // TEST 5: Rate Limiter Token Bucket
  console.log("[TEST 5] Verifying Token Bucket Rate Limiter...");
  const testId = `test_rate_${Date.now()}`;
  const res1 = checkRateLimit(testId, 2, 0);
  assert.strictEqual(res1.allowed, true, "First request must be allowed");
  const res2 = checkRateLimit(testId, 2, 0);
  assert.strictEqual(res2.allowed, true, "Second request within capacity must be allowed");
  const res3 = checkRateLimit(testId, 2, 0);
  assert.strictEqual(res3.allowed, false, "Third request exceeding capacity must be blocked");
  console.log("  ✔ Rate limiter successfully throttles excess requests.\n");

  // TEST 6: Product CRUD Lifecycle in Database
  console.log("[TEST 6] Verifying Product Catalogue CRUD Operations...");
  const testSlug = `test-platform-${Date.now()}`;
  const createdProd = await prisma.product.create({
    data: {
      name: "Test Dynamic Platform",
      slug: testSlug,
      category: "Autonomous Systems",
      status: "in-development",
      statusBadge: "Testing",
      version: "v0.0.1-test",
      tagline: "Test platform for automated verification",
      shortDescription: "A platform created dynamically during automated testing verification.",
    },
  });
  assert(createdProd.id, "Product must be created with ID");
  assert.strictEqual(createdProd.slug, testSlug);

  // Read
  const fetchedProd = await prisma.product.findUnique({ where: { slug: testSlug } });
  assert(fetchedProd, "Created product must be queryable");
  assert.strictEqual(fetchedProd.name, "Test Dynamic Platform");

  // Update
  const updatedProd = await prisma.product.update({
    where: { id: createdProd.id },
    data: { status: "private-beta", version: "v0.0.2-test" },
  });
  assert.strictEqual(updatedProd.status, "private-beta");
  assert.strictEqual(updatedProd.version, "v0.0.2-test");

  // Delete
  await prisma.product.delete({ where: { id: createdProd.id } });
  const deletedCheck = await prisma.product.findUnique({ where: { slug: testSlug } });
  assert.strictEqual(deletedCheck, null, "Deleted product must no longer exist");
  console.log("  ✔ Product Create, Read, Update, Delete lifecycle confirmed.\n");

  // TEST 7: Launch Announcement CRUD Lifecycle
  console.log("[TEST 7] Verifying Launch Announcement CRUD Operations...");
  const testAnnounceSlug = `test-announcement-${Date.now()}`;
  const createdAnnounce = await prisma.launchAnnouncement.create({
    data: {
      title: "Automated Test Announcement",
      slug: testAnnounceSlug,
      version: "v1.0.0-test",
      summary: "Summary for automated test announcement.",
      content: "Full detailed changelog content for automated testing verification.",
      releaseType: "feature",
      status: "published",
    },
  });
  assert(createdAnnounce.id, "Announcement must have ID");

  // Update
  const updatedAnnounce = await prisma.launchAnnouncement.update({
    where: { id: createdAnnounce.id },
    data: { releaseType: "major" },
  });
  assert.strictEqual(updatedAnnounce.releaseType, "major");

  // Delete
  await prisma.launchAnnouncement.delete({ where: { id: createdAnnounce.id } });
  const checkAnnounce = await prisma.launchAnnouncement.findUnique({ where: { slug: testAnnounceSlug } });
  assert.strictEqual(checkAnnounce, null, "Deleted announcement must not exist");
  console.log("  ✔ Launch Announcement Create, Read, Update, Delete lifecycle confirmed.\n");

  // TEST 8: Contact Inquiries Status Mutation & Audit Trail
  console.log("[TEST 8] Verifying Contact Submission Lifecycle & Status Transitions...");
  const testContact = await prisma.contactSubmission.create({
    data: {
      name: "Test University Registrar",
      email: "registrar@university.edu",
      inquiryType: "sales",
      message: "Evaluating campus automation feasibility.",
      status: "pending",
    },
  });
  assert.strictEqual(testContact.status, "pending");

  const reviewedContact = await prisma.contactSubmission.update({
    where: { id: testContact.id },
    data: { status: "reviewed" },
  });
  assert.strictEqual(reviewedContact.status, "reviewed");

  const resolvedContact = await prisma.contactSubmission.update({
    where: { id: testContact.id },
    data: { status: "resolved" },
  });
  assert.strictEqual(resolvedContact.status, "resolved");

  await prisma.contactSubmission.delete({ where: { id: testContact.id } });
  console.log("  ✔ Contact inquiry state machine (pending -> reviewed -> resolved) passed.\n");

  // TEST 9: Early Access Request Lifecycle
  console.log("[TEST 9] Verifying Early Access Pilot Application Lifecycle...");
  const testPilot = await prisma.earlyAccessRequest.create({
    data: {
      name: "Dr. Evelyn Reed",
      email: "reed@institute.org",
      organization: "Institute for Advanced Studies",
      productInterest: "aurix",
      useCase: "Refactoring research kernels.",
      status: "pending",
    },
  });
  assert.strictEqual(testPilot.status, "pending");

  const approvedPilot = await prisma.earlyAccessRequest.update({
    where: { id: testPilot.id },
    data: { status: "approved" },
  });
  assert.strictEqual(approvedPilot.status, "approved");

  await prisma.earlyAccessRequest.delete({ where: { id: testPilot.id } });
  console.log("  ✔ Early access application approval state machine passed.\n");

  // TEST 10: Webhook Cryptographic Signature Verification
  console.log("[TEST 10] Verifying Billing Webhook Signature Cryptographic Verification...");
  const secretKey = process.env.STRIPE_WEBHOOK_SECRET || process.env.SESSION_SECRET || "astropic_dev_webhook_signing_secret_32chars";
  const testPayload = JSON.stringify({ id: "evt_test_123", type: "invoice.paid" });
  const validSignature = crypto.createHmac("sha256", secretKey).update(testPayload).digest("hex");

  assert.strictEqual(verifyWebhookSignature(testPayload, validSignature), true, "Valid HMAC signature must verify");
  assert.strictEqual(verifyWebhookSignature(testPayload, "invalid_sig_abc123"), false, "Tampered signature must be rejected");
  assert.strictEqual(verifyWebhookSignature(testPayload, null), false, "Missing signature must be rejected");
  console.log("  ✔ Webhook signature verification confirmed.\n");

  // TEST 11: Idempotent Webhook Processing & State Mutation
  console.log("[TEST 11] Verifying Idempotent Billing Webhook State Mutation...");
  const org = await prisma.organization.findFirst();
  assert(org, "Must have an organization in database");

  const testEventId = `evt_idempotent_${Date.now()}`;
  const webhookEvent = {
    id: testEventId,
    type: "invoice.paid",
    data: {
      organizationId: org.id,
      amount: 2900,
      currency: "USD",
      invoiceNumber: `INV-TEST-${Date.now().toString().slice(-4)}`,
    },
  };

  // First execution: should process and create invoice
  const firstExec = await processBillingWebhookEvent(webhookEvent);
  assert.strictEqual(firstExec.processed, true, "First webhook execution must process");

  const createdInvoice = await prisma.invoiceRecord.findFirst({
    where: { invoiceNumber: webhookEvent.data.invoiceNumber },
  });
  assert(createdInvoice, "Invoice record must be created by verified webhook");
  assert.strictEqual(createdInvoice.status, "paid");

  // Second execution: must be detected as duplicate and ignored (idempotent)
  const secondExec = await processBillingWebhookEvent(webhookEvent);
  assert.strictEqual(secondExec.processed, false, "Second duplicate execution must NOT re-process");
  assert(secondExec.message.includes("already processed previously"), "Idempotency message must be emitted");

  // Clean up test billing event and invoice
  await prisma.billingEvent.delete({ where: { eventId: testEventId } });
  await prisma.invoiceRecord.delete({ where: { id: createdInvoice.id } });
  console.log("  ✔ Idempotent billing webhook processing & invoice generation confirmed.\n");

  // TEST 12: Organization Invitations & Tokens
  console.log("[TEST 12] Verifying Organization Team Invitation Lifecycle...");
  const inviteToken = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  const invite = await prisma.organizationInvitation.create({
    data: {
      organizationId: org.id,
      email: "new.hire@institution.edu",
      role: "MEMBER",
      token: inviteToken,
      status: "pending",
      expiresAt,
    },
  });
  assert(invite.id, "Invitation must be created");
  assert.strictEqual(invite.status, "pending");

  // Revoke invitation
  const revoked = await prisma.organizationInvitation.update({
    where: { id: invite.id },
    data: { status: "revoked" },
  });
  assert.strictEqual(revoked.status, "revoked");

  await prisma.organizationInvitation.delete({ where: { id: invite.id } });
  console.log("  ✔ Organization team invitation token & revocation lifecycle passed.\n");

  console.log("=== ALL TEST SUITES PASSED SUCCESSFULLY (12/12 SUITES VERIFIED) ===");
}

runTestSuite()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Test Suite Failure:", err);
    process.exit(1);
  });

import { ensureDatabaseSeeded } from "../lib/seed";
import { prisma } from "../lib/prisma";

async function main() {
  console.log("Seeding initial ASTROPIC ecosystem data...");
  await ensureDatabaseSeeded();
  const users = await prisma.user.count();
  const products = await prisma.product.count();
  const announcements = await prisma.launchAnnouncement.count();
  console.log(`Seed completed successfully! Users: ${users}, Products: ${products}, Announcements: ${announcements}`);
  process.exit(0);
}

main().catch((e) => {
  console.error("Seed failed:", e);
  process.exit(1);
});

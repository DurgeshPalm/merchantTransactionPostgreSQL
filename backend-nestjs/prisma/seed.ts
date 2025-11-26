import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.transaction.deleteMany();
  await prisma.merchant.deleteMany();

  const m1 = await prisma.merchant.create({
    data: {
      name: "Acme Stores",
      email: "acme@example.com",
      phone: "9999999999"
    }
  });

  const m2 = await prisma.merchant.create({
    data: {
      name: "Beta Retail",
      email: "beta@example.com",
      phone: "8888888888"
    }
  });

  await prisma.transaction.createMany({
    data: [
      { merchantId: m1.id, amount: 1250.50, currency: "INR", status: "SUCCESS", description: "Order #1001" },
      { merchantId: m1.id, amount: 550.00, currency: "INR", status: "FAILED", description: "Order #1002" },
      { merchantId: m2.id, amount: 320.00, currency: "INR", status: "PENDING", description: "Order #2001" }
    ]
  });

  console.log("Seed completed");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import "dotenv/config";
import { prisma } from "./db";
import { hashPassword } from "./auth";

async function main() {
  console.log("Seeding database...");

  const hashedPassword = await hashPassword("admin123");

  const superAdmin = await prisma.user.upsert({
    where: { email: "admin@caflow.local" },
    update: {},
    create: {
      email: "admin@caflow.local",
      password: hashedPassword,
      name: "System Admin",
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });
  console.log("Created super admin:", superAdmin.email);

  const partner = await prisma.user.upsert({
    where: { email: "partner@caflow.local" },
    update: {},
    create: {
      email: "partner@caflow.local",
      password: hashedPassword,
      name: "CA Partner",
      role: "PARTNER",
      isActive: true,
    },
  });
  console.log("Created partner:", partner.email);

  const manager = await prisma.user.upsert({
    where: { email: "manager@caflow.local" },
    update: {},
    create: {
      email: "manager@caflow.local",
      password: hashedPassword,
      name: "Office Manager",
      role: "MANAGER",
      isActive: true,
    },
  });
  console.log("Created manager:", manager.email);

  const staff = await prisma.user.upsert({
    where: { email: "staff@caflow.local" },
    update: {},
    create: {
      email: "staff@caflow.local",
      password: hashedPassword,
      name: "Junior CA",
      role: "STAFF",
      isActive: true,
    },
  });
  console.log("Created staff:", staff.email);

  const existingClients = await prisma.client.count();
  if (existingClients === 0) {
    const clients = await Promise.all([
      prisma.client.create({
        data: {
          name: "Rajesh Kumar Sharma",
          businessName: "Rajesh Trading Co.",
          clientType: "PROPRIETORSHIP",
          pan: "ABCDE1234F",
          gstin: "27ABCDE1234F1Z1",
          mobile: "9876543210",
          email: "rajesh@trading.com",
          address: "Mumbai, Maharashtra",
          monthlyFee: 2500,
          assignedToId: staff.id,
        },
      }),
      prisma.client.create({
        data: {
          name: "Priya Industries Pvt Ltd",
          clientType: "PVT_LTD",
          pan: "AABCP1234E",
          gstin: "27AABCP1234E1Z1",
          mobile: "9988776655",
          email: "accounts@priya.com",
          address: "Andheri East, Mumbai",
          monthlyFee: 15000,
          assignedToId: manager.id,
        },
      }),
      prisma.client.create({
        data: {
          name: "Tech Solutions LLP",
          clientType: "LLP",
          pan: "AABCT1234G",
          gstin: "27AABCT1234G1Z1",
          mobile: "9876123450",
          email: "finance@techsol.com",
          address: "Bandra West, Mumbai",
          monthlyFee: 12000,
          assignedToId: manager.id,
        },
      }),
      prisma.client.create({
        data: {
          name: "Amit Verma",
          clientType: "INDIVIDUAL",
          pan: "AACEV1234K",
          mobile: "9123456789",
          email: "amit@example.com",
          address: "Powai, Mumbai",
          monthlyFee: 1500,
          assignedToId: staff.id,
        },
      }),
      prisma.client.create({
        data: {
          name: "Global Services Ltd",
          clientType: "PUBLIC_LTD",
          pan: "AABCG1234J",
          gstin: "27AABCG1234J1Z1",
          mobile: "9000012345",
          email: "cfo@globalservices.com",
          address: "Nariman Point, Mumbai",
          monthlyFee: 25000,
          assignedToId: partner.id,
        },
      }),
    ]);
    console.log("Created", clients.length, "sample clients");

    for (const client of clients) {
      await prisma.deadline.create({
        data: {
          clientId: client.id,
          type: "GST",
          title: "GST Return Filing",
          dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 20),
          status: "PENDING",
          financialYear: "2025-26",
          period: "April 2025",
          assignedToId: staff.id,
        },
      });

      await prisma.deadline.create({
        data: {
          clientId: client.id,
          type: "TDS",
          title: "TDS Return Filing",
          dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 2, 15),
          status: "PENDING",
          financialYear: "2025-26",
          period: "Q1 FY26",
          assignedToId: staff.id,
        },
      });
    }
    console.log("Created deadlines for clients");

    const invoice1 = await prisma.invoice.create({
      data: {
        invoiceNumber: "INV/202604/0001",
        clientId: clients[0].id,
        issueDate: new Date(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: "SENT",
        subtotal: 2500,
        taxAmount: 450,
        total: 2950,
        items: JSON.stringify([
          { description: "Monthly Accounting Services", quantity: 1, rate: 2000, amount: 2000 },
          { description: "GST Filing", quantity: 1, rate: 500, amount: 500 },
        ]),
      },
    });

    const invoice2 = await prisma.invoice.create({
      data: {
        invoiceNumber: "INV/202604/0002",
        clientId: clients[1].id,
        issueDate: new Date(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: "DRAFT",
        subtotal: 15000,
        taxAmount: 2700,
        total: 17700,
        items: JSON.stringify([
          { description: "Monthly Accounting", quantity: 1, rate: 10000, amount: 10000 },
          { description: "GST & TDS Filing", quantity: 1, rate: 3000, amount: 3000 },
          { description: "Audit Services", quantity: 1, rate: 2000, amount: 2000 },
        ]),
      },
    });

    await prisma.payment.create({
      data: {
        invoiceId: invoice1.id,
        amount: 2950,
        paymentDate: new Date(),
        paymentMode: "BANK_TRANSFER",
        reference: "REF/2026/001",
      },
    });
    console.log("Created invoices and payment");

    for (const client of clients.slice(0, 3)) {
      await prisma.task.create({
        data: {
          title: `Prepare GST Return for ${client.name}`,
          description: "Collect invoices and bank statements",
          clientId: client.id,
          assignedToId: staff.id,
          createdById: manager.id,
          status: "TODO",
          priority: "HIGH",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });

      await prisma.task.create({
        data: {
          title: `TDS Computation for ${client.name}`,
          description: "Calculate TDS on payments",
          clientId: client.id,
          assignedToId: staff.id,
          createdById: manager.id,
          status: "IN_PROGRESS",
          priority: "MEDIUM",
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        },
      });
    }
    console.log("Created tasks");
  }

  await prisma.setting.upsert({
    where: { key: "company_name" },
    update: {},
    create: {
      key: "company_name",
      value: "CAFlow Enterprise",
    },
  });

  await prisma.setting.upsert({
    where: { key: "fiscal_year_start" },
    update: {},
    create: {
      key: "fiscal_year_start",
      value: "04-01",
    },
  });

  console.log("Database seeding completed!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seed error:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
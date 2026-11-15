import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("=== Reparando Crédito #240 (Cristian Eb) y créditos con descuadres de centavos ===");

  // 1. CRÉDITO #240 - Cristian Reynaldo Eb Poot
  const c240 = await prisma.credit.findFirstOrThrow({
    where: { creditNumber: 240 },
    include: { installments: { orderBy: { installmentNumber: "asc" } } },
  });

  await prisma.$transaction([
    prisma.credit.update({
      where: { id: c240.id },
      data: {
        interestAmount: "1500.00",
        totalAmount: "4200.00",
        installmentAmount: "350.00",
      },
    }),
    ...c240.installments.map((inst) => {
      const isPaid = inst.installmentNumber <= 2;
      return prisma.creditInstallment.update({
        where: { id: inst.id },
        data: {
          principalComponent: "225.00",
          interestComponent: "125.00",
          scheduledAmount: "350.00",
          paidAmount: isPaid ? "350.00" : "0.00",
          status: isPaid ? "paid" : "pending",
          paidAt:
            inst.installmentNumber === 2
              ? new Date("2026-11-15T02:21:53.345Z")
              : inst.paidAt,
        },
      });
    }),
    prisma.payment.update({
      where: { id: "5a58b8a0-3dd6-4f55-b813-dca037ebd6aa" },
      data: { amount: "350.00" },
    }),
    prisma.paymentAllocation.update({
      where: { id: "ca0f6f30-d4dc-4b70-a937-14aaa3aa0d29" },
      data: { amountApplied: "350.00" },
    }),
    prisma.collectionItem.update({
      where: { id: "6ccfe0af-7614-4a52-83f5-accb87df34d4" },
      data: {
        expectedAmount: "350.00",
        collectedAmount: "350.00",
        status: "paid",
      },
    }),
  ]);
  console.log("✔ Crédito #240 (Cristian Eb) reparado.");

  // 2. CRÉDITO #239 - Fabiola Alejandra Herrera Uitz
  const c239 = await prisma.credit.findFirstOrThrow({
    where: { creditNumber: 239 },
    include: { installments: { orderBy: { installmentNumber: "asc" } } },
  });
  await prisma.$transaction([
    ...c239.installments.map((inst) => {
      const isPaid = inst.installmentNumber <= 2;
      const cap = inst.installmentNumber <= 4 ? "416.00" : "417.00";
      const int = inst.installmentNumber <= 4 ? "189.00" : "188.00";
      return prisma.creditInstallment.update({
        where: { id: inst.id },
        data: {
          principalComponent: cap,
          interestComponent: int,
          scheduledAmount: "605.00",
          paidAmount: isPaid ? "605.00" : "0.00",
          status: isPaid ? "paid" : "pending",
          paidAt: isPaid ? inst.paidAt : null,
        },
      });
    }),
    prisma.paymentAllocation.update({
      where: { id: "551764f3-9970-4c0a-bf96-34bdef8363eb" },
      data: { amountApplied: "605.00" },
    }),
    prisma.paymentAllocation.deleteMany({
      where: { id: { in: ["efc8e250-fa49-4c9f-a197-6d45eec48bb4", "068632d1-cf2f-4bb4-9d38-9b2c0f1c9275"] } },
    }),
    prisma.paymentAllocation.update({
      where: { id: "246cbbf2-6691-435b-9926-fff7e7a8aca7" },
      data: { amountApplied: "605.00" },
    }),
    prisma.collectionItem.updateMany({
      where: { id: { in: ["2e1c1c91-0ae7-465e-b16a-73593974e12f", "da56539e-3ae3-4c55-95ef-0d9e2b3b62c4"] } },
      data: {
        expectedAmount: "605.00",
        collectedAmount: "605.00",
        status: "paid",
      },
    }),
  ]);
  console.log("✔ Crédito #239 (Fabiola Herrera) reparado.");

  // 3. CRÉDITO #242 - Ana María Salas Cocom
  const c242 = await prisma.credit.findFirstOrThrow({
    where: { creditNumber: 242 },
    include: { installments: { orderBy: { installmentNumber: "asc" } } },
  });
  await prisma.$transaction([
    ...c242.installments.map((inst) => {
      const isPaid = inst.installmentNumber === 1;
      const cap = inst.installmentNumber <= 4 ? "166.00" : "167.00";
      const int = inst.installmentNumber <= 4 ? "84.00" : "83.00";
      return prisma.creditInstallment.update({
        where: { id: inst.id },
        data: {
          principalComponent: cap,
          interestComponent: int,
          scheduledAmount: "250.00",
          paidAmount: isPaid ? "250.00" : "0.00",
          status: isPaid ? "paid" : "pending",
          paidAt: isPaid ? inst.paidAt : null,
        },
      });
    }),
    prisma.paymentAllocation.update({
      where: { id: "2177277c-919a-48bb-b155-7e6ba5153840" },
      data: { amountApplied: "250.00" },
    }),
    prisma.paymentAllocation.deleteMany({
      where: { id: "7ed18d08-3955-448d-9cc1-a1b298c05d28" },
    }),
    prisma.collectionItem.update({
      where: { id: "e628f693-2521-4efd-8743-e5e2df50d0eb" },
      data: {
        expectedAmount: "250.00",
        collectedAmount: "250.00",
        status: "paid",
      },
    }),
  ]);
  console.log("✔ Crédito #242 (Ana María Salas) reparado.");

  // 4. CRÉDITO #243 - Roger Ambrosio Espadas Sosa
  const c243 = await prisma.credit.findFirstOrThrow({
    where: { creditNumber: 243 },
    include: { installments: { orderBy: { installmentNumber: "asc" } } },
  });
  await prisma.$transaction([
    ...c243.installments.map((inst) => {
      const isPaid = inst.installmentNumber === 1;
      const cap = inst.installmentNumber <= 8 ? "833.00" : "834.00";
      const int = inst.installmentNumber <= 8 ? "517.00" : "516.00";
      return prisma.creditInstallment.update({
        where: { id: inst.id },
        data: {
          principalComponent: cap,
          interestComponent: int,
          scheduledAmount: "1350.00",
          paidAmount: isPaid ? "1350.00" : "0.00",
          status: isPaid ? "paid" : "pending",
          paidAt: isPaid ? inst.paidAt : null,
        },
      });
    }),
    prisma.paymentAllocation.update({
      where: { id: "1685826c-8a9f-4b7f-bbc7-b1b7a81ac153" },
      data: { amountApplied: "1350.00" },
    }),
    prisma.paymentAllocation.deleteMany({
      where: { id: "3cfc785c-788f-492c-bf84-20f5f32827e4" },
    }),
    prisma.collectionItem.update({
      where: { id: "eabf7dd5-e000-4e9a-aadd-0d0d5601ff14" },
      data: {
        expectedAmount: "1350.00",
        collectedAmount: "1350.00",
        status: "paid",
      },
    }),
  ]);
  console.log("✔ Crédito #243 (Roger Espadas) reparado.");

  // 5. CRÉDITO #245 y #246
  const c245 = await prisma.credit.findFirstOrThrow({
    where: { creditNumber: 245 },
    include: { installments: { orderBy: { installmentNumber: "asc" } } },
  });
  const c246 = await prisma.credit.findFirstOrThrow({
    where: { creditNumber: 246 },
    include: { installments: { orderBy: { installmentNumber: "asc" } } },
  });

  await prisma.$transaction([
    ...[...c245.installments, ...c246.installments].map((inst) => {
      const isPaid = inst.installmentNumber === 1;
      const cap = inst.installmentNumber <= 8 ? "312.00" : "313.00";
      const int = inst.installmentNumber <= 8 ? "188.00" : "187.00";
      return prisma.creditInstallment.update({
        where: { id: inst.id },
        data: {
          principalComponent: cap,
          interestComponent: int,
          scheduledAmount: "500.00",
          paidAmount: isPaid ? "500.00" : "0.00",
          status: isPaid ? "paid" : "pending",
        },
      });
    }),
    prisma.payment.updateMany({
      where: { id: { in: ["98a07f05-a920-499f-bdc1-5d181fe6e98c", "8c455548-ef7b-411a-84ff-92c3d93e2e04"] } },
      data: { amount: "500.00" },
    }),
    prisma.paymentAllocation.updateMany({
      where: { id: { in: ["cb8fb632-58f2-47ec-aaa3-0cf2ed29f8b3", "0eeabb2c-8a10-4df2-99f9-b6004e617b4d"] } },
      data: { amountApplied: "500.00" },
    }),
    prisma.collectionItem.updateMany({
      where: { id: { in: ["3d5f0c2f-119d-4977-8310-c86aa7a24f21", "daea5b28-b3c7-44ea-b851-3edbd396d39d"] } },
      data: {
        expectedAmount: "500.00",
        collectedAmount: "500.00",
        status: "paid",
      },
    }),
  ]);
  console.log("✔ Créditos #245 y #246 reparados.");

  // Recalcular totales de las jornadas de cobro recientes
  const recentDays = await prisma.collectionDay.findMany({
    orderBy: { collectionDate: "desc" },
    take: 5,
  });
  for (const day of recentDays) {
    const items = await prisma.collectionItem.findMany({
      where: { collectionDayId: day.id },
    });
    const totalExpected = items.reduce((s, i) => s + Number(i.expectedAmount), 0);
    const totalCollected = items.reduce((s, i) => s + Number(i.collectedAmount), 0);
    const totalPending = items.reduce(
      (s, i) => s + (i.status === "paid" ? 0 : Math.max(Number(i.expectedAmount) - Number(i.collectedAmount), 0)),
      0,
    );
    const totalOverdue = items
      .filter((i) => i.status === "overdue" || i.status === "missed")
      .reduce((s, i) => s + Math.max(Number(i.expectedAmount) - Number(i.collectedAmount), 0), 0);

    await prisma.collectionDay.update({
      where: { id: day.id },
      data: {
        totalExpected: totalExpected.toFixed(2),
        totalCollected: totalCollected.toFixed(2),
        totalPending: totalPending.toFixed(2),
        totalOverdue: totalOverdue.toFixed(2),
      },
    });
  }

  console.log("=== Reparación completada con éxito ===");
}

main()
  .catch((e) => {
    console.error("Error:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

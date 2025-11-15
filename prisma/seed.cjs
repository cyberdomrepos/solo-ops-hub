//load Prisma Client and create one shared client instance.
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Clear helper - remove exsiting data
// small function that wipes tables in the correct order
async function main() {
  console.log("Seeing database...");

  //Wipee old data (safe for dev)
  await prisma.payment.deleteMany();
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.client.deleteMany();

  //Create a couple of clients with nested projects/tasks/payments
  const bossman = await prisma.client.create({
    data: {
      name: "Bossman Games",
      email: "bossman@example.com",
      platform: "DIRECT",
      notes: "Long-term client for game OSTs and web dev",
      websiteUrl: "https://bossman-games.test",
      projects: {
        create: [
          {
            title: "Cyberpunk OST Vol. 1",
            type: "MUSIC",
            status: "ACTIVE",
            budget: 800,
            currency: "USD",
            startDate: new Date(),
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
            tasks: {
              create: [
                {
                  title: "Main menu track draft",
                  status: "IN_PROGRESS",
                  dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
                },
              ],
            },
            payments: {
              create: [
                {
                  amount: 400,
                  currency: "USD",
                  source: "Invoice #INV-001",
                  date: new Date(),
                },
              ],
            },
          },
          {
            title: "Marketing Landing Page",
            type: "WEB_DEV",
            status: "PLANNED",
            budget: 1200,
            currency: "USD",
            startDate: new Date(),
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
          },
        ],
      },
    },
  });

  const fiverrClient = await prisma.client.create({
    data: {
      name: "PixelKnight",
      email: "pixelknight@example.com",
      platform: "FIVERR",
      notes: "Repeat buyer from Fiverr (retro game music).",
      projects: {
        create: [
          {
            title: "8-bit Boss Theme Pack",
            type: "MUSIC",
            status: "DELIVERED",
            budget: 150,
            currency: "USD",
            startDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 days ago
            dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
            tasks: {
              create: [
                {
                  title: "Compose boss track v1",
                  status: "DONE",
                },
                {
                  title: "Final mix & master",
                  status: "DONE",
                },
              ],
            },
            payments: {
              create: [
                {
                  amount: 150,
                  currency: "USD",
                  source: "Fiverr Order #123456",
                  date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), // 9 days ago
                },
              ],
            },
          },
        ],
      },
    },
  });
  console.log("Seeded clients: ", bossman.name, "and", fiverrClient.name);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1); // exit with failure
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

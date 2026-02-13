import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function markOverdueEvents() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const result = await prisma.calendarEvent.updateMany({
    where: {
      dueDate: { lt: today },
      status: { not: "DONE" },
    },
    data: {
      status: "OVERDUE",
    },
  });

  console.log(`Marked ${result.count} events as overdue`);
}

async function createUpcomingNotifications() {
  const threeDaysFromNow = new Date();
  threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);
  threeDaysFromNow.setHours(23, 59, 59, 999);

  const upcomingEvents = await prisma.calendarEvent.findMany({
    where: {
      dueDate: {
        lte: threeDaysFromNow,
        gte: new Date(),
      },
      status: "UPCOMING",
    },
    include: {
      workspace: {
        include: {
          members: true,
        },
      },
    },
  });

  // In a real system, you would create Notification records here
  // For this demo, we'll just log them
  console.log(`Found ${upcomingEvents.length} events due in next 3 days`);
  for (const event of upcomingEvents) {
    console.log(`  - ${event.title} (due ${event.dueDate.toLocaleDateString()})`);
  }
}

async function rolloverUsageCounters() {
  const currentPeriod = new Date().toISOString().slice(0, 7);
  const lastMonth = new Date();
  lastMonth.setMonth(lastMonth.getMonth() - 1);
  const lastPeriod = lastMonth.toISOString().slice(0, 7);

  // Check if we need to create new counters for current period
  const existingCounters = await prisma.usageCounter.findMany({
    where: { period: currentPeriod },
  });

  if (existingCounters.length === 0) {
    // Get all workspaces and create counters for new period
    const workspaces = await prisma.workspace.findMany();
    for (const workspace of workspaces) {
      await prisma.usageCounter.upsert({
        where: {
          workspaceId_period: {
            workspaceId: workspace.id,
            period: currentPeriod,
          },
        },
        create: {
          workspaceId: workspace.id,
          period: currentPeriod,
          aiMessagesUsed: 0,
          noticesAnalyzedUsed: 0,
          documentsStoredBytesUsed: BigInt(0),
        },
        update: {},
      });
    }
    console.log(`Created usage counters for ${workspaces.length} workspaces for period ${currentPeriod}`);
  }
}

async function runWorker() {
  console.log(`[${new Date().toISOString()}] Running worker...`);

  try {
    await markOverdueEvents();
    await createUpcomingNotifications();
    await rolloverUsageCounters();
    console.log(`[${new Date().toISOString()}] Worker completed successfully`);
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Worker error:`, error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run immediately
runWorker();

// If running as a daemon, set up interval (every minute)
if (process.env.RUN_AS_DAEMON === "true") {
  setInterval(runWorker, 60 * 1000);
  console.log("Worker running as daemon (every 60 seconds)");
}

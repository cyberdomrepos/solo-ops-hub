import { prisma } from "../lib/db";
import { ProjectStatus, TaskStatus } from "@prisma/client";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}
export default async function Home() {
  //Compute "today" boundaries for tasks
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  const startOfTomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1
  );

  //Run queries in parallel for speed
  const [revenueAgg, activeProjectsCount, tasksTodayCount, clientsCount] =
    await Promise.all([
      prisma.payment.aggregate({ _sum: { amount: true } }),
      prisma.project.count({ where: { status: ProjectStatus.ACTIVE } }), // correct
      prisma.task.count({
        where: {
          status: TaskStatus.TODO,
          dueDate: { gte: startOfToday, lt: startOfTomorrow },
        },
      }),
      prisma.client.count(),
    ]);

  const totalRevenue = Number(revenueAgg._sum.amount ?? 0);

  return (
    <section className="space-y-6">
      {/** Page heading */}
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">
          High-level overview of your clients, projects, tasks, and revenue.
          Right now it&apos;s just a shell — we&apos;ll wire real data in later
          phases.
        </p>
      </header>

      {/** Summary cards row */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Total Revenue
          </p>
          <p className="mt-2 text-2xl font-semibold">
            {formatCurrency(totalRevenue)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Sum of all payments in the database.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Live Client Work
          </p>
          <p className="mt-2 text-2xl font-semibold">{activeProjectsCount}</p>
          <p className="mt-1 text-xs text-slate-500">
            Number of projects currently marked as ACTIVE.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Tasks Today
          </p>
          <p className="mt-2 text-2xl font-semibold">{tasksTodayCount}</p>
          <p className="mt-1 text-xs text-slate-500">
            Tasks with a due date on today&apos;s date and status TODO.
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Total Clients
          </p>
          <p className="mt-2 text-2xl font-semibold">{clientsCount}</p>
          <p className="mt-1 text-xs text-slate-500">
            All Cients stored in your ops hub.
          </p>
        </div>
      </div>

      {/** Placeholder for future charts / tables */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <p className="text-sm text-slate-300">
          This area will hold charts and lists (revenue over time, upcoming
          deadlines, etc.). For now, it&apos;s just a placeholder to shape the
          layout.
        </p>
      </div>
    </section>
  );
}

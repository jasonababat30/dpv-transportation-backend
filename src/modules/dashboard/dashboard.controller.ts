import type { Request, Response } from "express";
import { sql, eq } from "drizzle-orm";
import db from "@/db";
import { tripsTable } from "@/db/schema";

export async function getDashboard(_req: Request, res: Response) {
  try {
    const [result] = await db
      .select({
        totalTrips: sql<number>`COUNT(*)::int`,
        completedTrips: sql<number>`
          COUNT(*) FILTER (WHERE ${tripsTable.status} = 'completed')::int
        `,
        totalRevenue: sql<string>`
          COALESCE(
            SUM(${tripsTable.revenue})
              FILTER (WHERE ${tripsTable.status} = 'completed'),
            0
          )
        `,
        operatingExpenses: sql<string>`
          COALESCE(
            SUM(${tripsTable.operatingCost})
              FILTER (WHERE ${tripsTable.status} = 'completed'),
            0
          )
        `,
      })
      .from(tripsTable);

    if (!result) {
        throw new Error("No data found for dashboard metrics");
    }

    const revenue = Number(result.totalRevenue);
    const expenses = Number(result.operatingExpenses);
    const routeRevenue = await db
      .select({
        route: tripsTable.route,
        revenue: sql<string>`
          COALESCE(SUM(${tripsTable.revenue}), 0)
        `,
      })
      .from(tripsTable)
      .where(eq(tripsTable.status, "completed"))
      .groupBy(tripsTable.route)
      .orderBy(tripsTable.route);

    res.status(200).json({
      status: "success",
      data: {
        totalTrips: result.totalTrips,
        completedTrips: result.completedTrips,
        totalRevenue: revenue,
        operatingExpenses: expenses,
        totalProfit: revenue - expenses,
        revenueByRoute: routeRevenue.map((item) => ({
          route: item.route,
          revenue: Number(item.revenue),
        })),
      },
    });
  } catch (error) {
    console.error("Failed to fetch dashboard metrics:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch dashboard metrics",
    });
  }
}

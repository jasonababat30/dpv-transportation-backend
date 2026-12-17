import type { Request, Response } from "express";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import db from "@/db";
import { tripsTable } from "@/db/schema";

const tripStatusSchema = z.enum([
  "scheduled",
  "completed",
  "cancelled",
]);

const getTripsQuerySchema = z.object({
  status: tripStatusSchema.optional(),
});

export async function getTrips(
  req: Request,
  res: Response,
) {
  const parsedQuery = getTripsQuerySchema.safeParse(req.query);

  if (!parsedQuery.success) {
    res.status(400).json({
      status: "error",
      message: "Invalid query parameters",
      errors: parsedQuery.error.flatten(),
    });
    return;
  }

  try {
    const { status } = parsedQuery.data;

    const trips = await db
      .select()
      .from(tripsTable)
      .where(
        status ? eq(tripsTable.status, status) : undefined,
      )
      .orderBy(desc(tripsTable.tripDate));

    res.status(200).json({
      status: "success",
      message: "Successfully fetched trips",
      data: trips,
    });
  } catch (error) {
    console.error("🚗 Failed to fetch trips:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch trips",
    });
  }
}

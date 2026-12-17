
import type { Request, Response } from "express";
import { desc } from "drizzle-orm";
import db from "@/db";
import { tripsTable } from "@/db/schema";

export async function getTrips(
  _req: Request,
  res: Response,
) {
  try {
    const trips = await db
      .select()
      .from(tripsTable)
      .orderBy(desc(tripsTable.tripDate));

    res.status(200).json({
      status: "success",
      message: "Successfully fetched trips",
      data: trips,
    });
  } catch (error) {
    console.error("Failed to fetch trips:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to fetch trips",
      error
    });
  }
}

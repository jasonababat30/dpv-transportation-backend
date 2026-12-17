import type { Request, Response } from "express";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import db from "@/db";
import { tripsTable } from "@/db/schema";
import { createTripSchema, updateTripStatusSchema  } from "./trips.validation";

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


export async function createTrip(
  req: Request,
  res: Response,
) {
  const parsedBody = createTripSchema.safeParse(req.body);

  if (!parsedBody.success) {
    res.status(400).json({
      status: "error",
      message: "Invalid trip data",
      errors: parsedBody.error.flatten(),
    });
    return;
  }

  try {
    const data = parsedBody.data;

    const [trip] = await db
      .insert(tripsTable)
      .values({
        ...data,
        revenue: data.revenue.toFixed(2),
        operatingCost: data.operatingCost.toFixed(2),
      })
      .returning();

    res.status(201).json({
      status: "success",
      message: "Successfully created trip",
      data: trip,
    });
  } catch (error) {
    console.error("🚗 Failed to create trip:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to create trip",
      error
    });
  }
}

export async function updateTripStatus(
  req: Request,
  res: Response
) {
  const idResult = z.string().uuid().safeParse(req.params.id);
  const bodyResult = updateTripStatusSchema.safeParse(req.body);

  if (!idResult.success || !bodyResult.success) {
    res.status(400).json({
      status: "error",
      message: "Invalid trip ID or status",
      error: idResult.error ?? bodyResult.error
    });
    return;
  }

  try {
    const [trip] = await db
      .update(tripsTable)
      .set({ status: bodyResult.data.status })
      .where(eq(tripsTable.id, idResult.data))
      .returning();

    if (!trip) {
      res.status(404).json({
        status: "error",
        message: "Trip not found",
      });
      return;
    }

    res.status(200).json({
      status: "success",
      message: "Trip status updated successfully",
      data: trip,
    });
  } catch (error) {
    console.error("Failed to update trip status:", error);

    res.status(500).json({
      status: "error",
      message: "Failed to update trip status",
    });
  }
}

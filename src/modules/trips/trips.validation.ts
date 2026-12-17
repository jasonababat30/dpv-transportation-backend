
import { z } from "zod";

export const createTripSchema = z.object({
  tripDate: z.iso.date(),

  route: z.string().trim().min(1).max(100),

  driver: z.string().trim().min(1).max(150),

  passengers: z.number().int().nonnegative(),

  revenue: z.number().finite().nonnegative(),

  operatingCost: z.number().finite().nonnegative(),

  status: z
    .enum(["scheduled", "completed", "cancelled"])
    .default("scheduled"),
});

export const updateTripStatusSchema = z.object({
  status: z.enum(["scheduled", "completed", "cancelled"]),
});


import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  date,
  integer,
  numeric,
  timestamp,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const tripStatusEnum = pgEnum("trip_status", [
  "scheduled",
  "completed",
  "cancelled",
]);

export const tripsTable = pgTable(
  "trips",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    tripDate: date("trip_date").notNull(),

    route: varchar("route", { length: 100 }).notNull(),

    driver: varchar("driver", { length: 150 }).notNull(),

    passengers: integer("passengers").notNull(),

    revenue: numeric("revenue", {
      precision: 12,
      scale: 2,
    }).notNull(),

    operatingCost: numeric("operating_cost", {
      precision: 12,
      scale: 2,
    }).notNull(),

    status: tripStatusEnum("status")
      .notNull()
      .default("scheduled"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      "trips_passengers_nonnegative",
      sql`${table.passengers} >= 0`,
    ),
    check(
      "trips_revenue_nonnegative",
      sql`${table.revenue} >= 0`,
    ),
    check(
      "trips_operating_cost_nonnegative",
      sql`${table.operatingCost} >= 0`,
    ),
  ],
);

export type Trips = typeof tripsTable.$inferSelect;
export type InsertTrip = typeof tripsTable.$inferInsert;

const schema = {
  tripStatusEnum,
  tripsTable
};

export default schema;

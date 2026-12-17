CREATE TYPE "public"."trip_status" AS ENUM('scheduled', 'completed', 'cancelled');--> statement-breakpoint
CREATE TABLE "trips" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"trip_date" date NOT NULL,
	"route" varchar(100) NOT NULL,
	"driver" varchar(150) NOT NULL,
	"passengers" integer NOT NULL,
	"revenue" numeric(12, 2) NOT NULL,
	"operating_cost" numeric(12, 2) NOT NULL,
	"status" "trip_status" DEFAULT 'scheduled' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "trips_passengers_nonnegative" CHECK ("trips"."passengers" >= 0),
	CONSTRAINT "trips_revenue_nonnegative" CHECK ("trips"."revenue" >= 0),
	CONSTRAINT "trips_operating_cost_nonnegative" CHECK ("trips"."operating_cost" >= 0)
);

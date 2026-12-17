
import db, { client } from "@/db";
import { tripsTable } from "@/db/schema";

const seedTrips = [
  {
    tripDate: "2026-12-01",
    route: "Manila - Quezon City",
    driver: "Alex Santos",
    passengers: 12,
    revenue: "240.00",
    operatingCost: "85.50",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-02",
    route: "Makati - Pasig",
    driver: "Maria Reyes",
    passengers: 8,
    revenue: "160.00",
    operatingCost: "55.00",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-03",
    route: "Manila - Quezon City",
    driver: "Jose Cruz",
    passengers: 10,
    revenue: "200.00",
    operatingCost: "75.00",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-04",
    route: "Taguig - Makati",
    driver: "Ana Garcia",
    passengers: 6,
    revenue: "120.00",
    operatingCost: "45.00",
    status: "cancelled" as const,
  },
  {
    tripDate: "2026-12-05",
    route: "Makati - Pasig",
    driver: "Pedro Lim",
    passengers: 15,
    revenue: "300.00",
    operatingCost: "110.00",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-06",
    route: "Taguig - Makati",
    driver: "Sofia Ramos",
    passengers: 9,
    revenue: "180.00",
    operatingCost: "65.00",
    status: "scheduled" as const,
  },
  {
    tripDate: "2026-12-07",
    route: "Manila - Quezon City",
    driver: "Miguel Torres",
    passengers: 20,
    revenue: "400.00",
    operatingCost: "150.00",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-08",
    route: "Makati - Pasig",
    driver: "Isabel Flores",
    passengers: 5,
    revenue: "100.00",
    operatingCost: "35.00",
    status: "cancelled" as const,
  },
  {
    tripDate: "2026-12-09",
    route: "Taguig - Makati",
    driver: "Daniel Mendoza",
    passengers: 11,
    revenue: "220.00",
    operatingCost: "80.00",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-10",
    route: "Manila - Quezon City",
    driver: "Lara Bautista",
    passengers: 7,
    revenue: "140.00",
    operatingCost: "50.00",
    status: "scheduled" as const,
  },
  {
    tripDate: "2026-12-11",
    route: "Makati - Pasig",
    driver: "Rafael Aquino",
    passengers: 14,
    revenue: "280.00",
    operatingCost: "95.00",
    status: "completed" as const,
  },
  {
    tripDate: "2026-12-12",
    route: "Taguig - Makati",
    driver: "Camille Dela Cruz",
    passengers: 0,
    revenue: "0.00",
    operatingCost: "0.00",
    status: "scheduled" as const,
  },
];

async function seed() {
    console.log("🌱 Seeding trips data...");

    try {
        const existingTrips = await db
            .select({ id: tripsTable.id })
            .from(tripsTable)
            .limit(1);

        if (existingTrips.length > 0) {
            console.log("Trips already exist. Skipping seed.");
            return;
        }

        await db.insert(tripsTable).values(seedTrips);

        console.log(`✅ Successfully seeded ${seedTrips.length} trips.`);
    } catch (error) {
        console.error("❌ Failed to seed trips:", error);
        process.exitCode = 1;
    } finally {
        await client.end();
    }
}

seed()
    .then(() => console.log("🎉 Done!"))
    .catch(() => process.exit(1));

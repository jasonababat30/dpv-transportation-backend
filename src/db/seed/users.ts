import bcrypt from "bcryptjs";
import db, { client } from "@/db";
import { usersTable } from "@/db/schema";

const seedUsers = [
  {
    email: "admin@example.com",
    password: "Admin123!",
    role: "admin" as const,
  },
  {
    email: "viewer@example.com",
    password: "Viewer123!",
    role: "viewer" as const,
  },
];

async function seed() {
    console.log("🌱 Seeding users data...");
    try {
        for (const user of seedUsers) {
            const passwordHash = await bcrypt.hash(user.password, 12);

            await db
                .insert(usersTable)
                .values({
                    email: user.email,
                    passwordHash,
                    role: user.role,
                })
                .onConflictDoNothing({
                    target: usersTable.email,
                });
        }

        console.log("✅ Successfully seeded users.");
    } finally {
        await client.end();
    }
}

seed()
    .then(() => console.log("🎉 Done!"))
    .catch((error) => {
        console.error("❌ Failed to seed users:", error);
        process.exitCode = 1;
  });

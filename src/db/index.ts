import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import schema from "./schema";

export const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client, { schema });

export default db;

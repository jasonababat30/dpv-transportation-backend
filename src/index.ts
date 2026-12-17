
import "dotenv/config";
import "@/utils/env-checker";
import express from "express";
import cors from "cors";
import db from "@/db";
import { sql } from "drizzle-orm";
import tripsRouter from "@/modules/trips/trips.routes";
import dashboardRouter from "@/modules/dashboard/dashboard.routes";
import authRouter from "@/modules/auth/auth.routes";

const app = express();
const port = Number(process.env.PORT);
const frontendUrl = process.env.FRONTEND_URL;

app.use(cors({
  origin: frontendUrl
}));

app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    const result = await db.execute(
      sql`SELECT current_database() AS database`
    );

    res
      .status(200)
      .json({
        status: "success",
        message: "Database connection successful",
        data: {
          database: result[0]?.database
        }
      });
  } catch (error) {
    console.error("❌ Database health check failed: ", error);

    res
      .status(500)
      .json({
        status: "error",
        message: "Database connection failed",
      })
  }
});

/* ROUTES */
app.use("/api/trips", tripsRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log(`⭐ API running at port ${port}`);
});

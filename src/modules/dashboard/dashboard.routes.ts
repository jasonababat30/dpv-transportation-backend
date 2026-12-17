import { Router } from "express";
import { getDashboard } from "./dashboard.controller";
import { requireAuth } from "@/modules/auth/auth.middleware";

const router = Router();

router.get("/", requireAuth, getDashboard);

export default router;

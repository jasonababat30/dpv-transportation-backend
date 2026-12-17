import { Router } from "express";
import { 
    getTrips, 
    createTrip,
    updateTripStatus
} from "./trips.controller";
import { requireAuth, requireRole } from "@/modules/auth/auth.middleware";

const router = Router();

router.get("/", getTrips);

router.post(
    "/",
    requireAuth,
    requireRole("admin"), 
    createTrip
);

router.patch(
    "/:id/status", 
    requireAuth,
    requireRole("admin"),
    updateTripStatus
);

export default router;

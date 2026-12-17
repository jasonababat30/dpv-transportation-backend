
import { Router } from "express";
import { 
    getTrips, 
    createTrip,
    updateTripStatus
} from "./trips.controller";

const router = Router();

router.get("/", getTrips);
router.post("/", createTrip);
router.patch("/:id/status", updateTripStatus);

export default router;

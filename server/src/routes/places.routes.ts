
import { Router } from "express";
import { searchNearbyRestaurants } from "../controllers/places.controller.js";

const router = Router();

router.get("/", searchNearbyRestaurants);

export default router;

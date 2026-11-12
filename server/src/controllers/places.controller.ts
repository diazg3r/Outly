
import type { Request, Response } from "express";
import { getNearbyRestaurants } from "../services/places.service.js";

export async function searchNearbyRestaurants(
  req: Request,
  res: Response
): Promise<void> {
  const latitude = Number(req.query.latitude);
  const longitude = Number(req.query.longitude);
  const radius =
    req.query.radius === undefined
      ? 2000
      : Number(req.query.radius);

  if (
    req.query.latitude === undefined ||
    req.query.longitude === undefined ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    !Number.isFinite(radius) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180 ||
    radius <= 0 ||
    radius > 50000
  ) {
    res.status(400).json({
      error: "Invalid search parameters",
      message:
        "Provide valid latitude, longitude, and radius (1–50000 meters).",
    });
    return;
  }

  try {
    const restaurants = await getNearbyRestaurants(
      latitude,
      longitude,
      radius
    );

    res.status(200).json({
      count: restaurants.length,
      restaurants,
    });
  } catch (error) {
    console.error("Places API error:", error);

    res.status(502).json({
      error: "Restaurant search failed",
      message: "Unable to retrieve restaurants right now.",
    });
  }
}


import type { Request, Response } from 'express'
import { geocodeLocation } from '../services/geocoding.service.js'

export async function searchLocation(
  req: Request,
  res: Response
): Promise<void> {
  const location = req.query.location

  if (
    typeof location !== 'string' ||
    location.trim().length === 0 ||
    location.length > 200
  ) {
    res.status(400).json({
      error: 'Invalid location',
      message: 'Please provide a valid location name.',
    })
    return
  }

  try {
    const result = await geocodeLocation(location.trim())

    if (!result) {
      res.status(404).json({
        error: 'Location not found',
        message: 'No matching location was found.',
      })
      return
    }

    res.status(200).json(result)
  } catch (error) {
    console.error('Geocoding error:', error)

    res.status(502).json({
      error: 'Geocoding failed',
      message: 'Unable to search for this location right now.',
    })
  }
}

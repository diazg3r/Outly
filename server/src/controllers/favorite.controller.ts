import type { Request, Response } from 'express'
import { getAuth } from '@clerk/express'
import { prisma } from '../lib/prisma.js'
import {
  getFavorites,
  addFavorite,
  removeFavorite
} from '../services/favorite.service.js'

// Retrieve the authenticated database user
async function getDatabaseUser(req: Request) {
  const { isAuthenticated, userId } = getAuth(req)

  if (!isAuthenticated || !userId) {
    return null
  }

  return prisma.user.findUnique({
    where: {
      clerkId: userId
    }
  })
}

// Retrieve favorite restaurants
export async function listFavorites(req: Request, res: Response) {
  try {
    const user = await getDatabaseUser(req)

    if (!user) {
      return res.status(401).json({
        error: 'Unauthorized or user not synchronized'
      })
    }

    const favorites = await getFavorites(user.id)

    return res.status(200).json(favorites)
  } catch (error) {
    console.error('Error retrieving favorites:', error)

    return res.status(500).json({
      error: 'Failed to retrieve favorites'
    })
  }
}

// Save a favorite restaurant
export async function saveFavorite(req: Request, res: Response) {
  try {
    const user = await getDatabaseUser(req)

    if (!user) {
      return res.status(401).json({
        error: 'Unauthorized or user not synchronized'
      })
    }

    const {
      restaurantId,
      name,
      address,
      cuisine,
      outdoorSeating,
      latitude,
      longitude
    } = req.body ?? {}

    if (
      typeof restaurantId !== 'string' ||
      !restaurantId.trim() ||
      typeof name !== 'string' ||
      !name.trim() ||
      typeof address !== 'string' ||
      typeof latitude !== 'number' ||
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90 ||
      typeof longitude !== 'number' ||
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180 ||
      (cuisine != null && typeof cuisine !== 'string') ||
      (outdoorSeating != null && typeof outdoorSeating !== 'boolean')
    ) {
      return res.status(400).json({
        error: 'Invalid restaurant information'
      })
    }

    const favorite = await addFavorite(user.id, {
      restaurantId: restaurantId.trim(),
      name: name.trim(),
      address: address.trim(),
      cuisine: cuisine ?? null,
      outdoorSeating: outdoorSeating ?? null,
      latitude,
      longitude
    })

    return res.status(200).json(favorite)
  } catch (error) {
    console.error('Error saving favorite:', error)

    return res.status(500).json({
      error: 'Failed to save favorite'
    })
  }
}

// Delete a favorite restaurant
export async function deleteFavorite(req: Request, res: Response) {
  try {
    const user = await getDatabaseUser(req)

    if (!user) {
      return res.status(401).json({
        error: 'Unauthorized or user not synchronized'
      })
    }

    const { restaurantId } = req.params

    if (typeof restaurantId !== 'string' || !restaurantId.trim()) {
      return res.status(400).json({
        error: 'Restaurant ID is required'
      })
    }

    const result = await removeFavorite(user.id, restaurantId)

    if (result.count === 0) {
      return res.status(404).json({
        error: 'Favorite not found'
      })
    }

    return res.status(200).json({
      message: 'Favorite removed successfully'
    })
  } catch (error) {
    console.error('Error removing favorite:', error)

    return res.status(500).json({
      error: 'Failed to remove favorite'
    })
  }
}

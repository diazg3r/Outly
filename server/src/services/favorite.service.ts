import { prisma } from '../lib/prisma.js'

type FavoriteInput = {
  restaurantId: string
  name: string
  address: string
  cuisine: string | null
  outdoorSeating: boolean | null
  latitude: number
  longitude: number
}

// Retrieve a user's favorite restaurants
export async function getFavorites(userId: number) {
  return prisma.favorite.findMany({
    where: { userId },
    orderBy: {
      createdAt: 'desc'
    }
  })
}

// Save a favorite restaurant
export async function addFavorite(
  userId: number,
  restaurant: FavoriteInput
) {
  return prisma.favorite.upsert({
    where: {
      userId_restaurantId: {
        userId,
        restaurantId: restaurant.restaurantId
      }
    },
    update: {},
    create: {
      ...restaurant,
      userId
    }
  })
}

// Remove a favorite restaurant
export async function removeFavorite(
  userId: number,
  restaurantId: string
) {
  return prisma.favorite.deleteMany({
    where: {
      userId,
      restaurantId
    }
  })
}
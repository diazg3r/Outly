import { Router } from 'express'
import {
  listFavorites,
  saveFavorite,
  deleteFavorite
} from '../controllers/favorite.controller.js'

const router = Router()

// Retrieve favorite restaurants
router.get('/', listFavorites)

// Save a favorite restaurant
router.post('/', saveFavorite)

// Remove a favorite restaurant
router.delete('/:restaurantId', deleteFavorite)

export default router
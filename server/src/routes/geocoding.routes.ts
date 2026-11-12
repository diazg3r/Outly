
import { Router } from 'express'
import { searchLocation } from '../controllers/geocoding.controller.js'

const router = Router()

router.get('/', searchLocation)

export default router

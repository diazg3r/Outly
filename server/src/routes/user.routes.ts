import { Router } from 'express'
import { syncUser } from '../controllers/user.controller.js'

const router = Router()

// Synchronize authenticated user
router.post('/sync', syncUser)

export default router
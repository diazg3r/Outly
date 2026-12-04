import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, getAuth } from '@clerk/express'

import userRoutes from './routes/user.routes.js'
import placesRoutes from './routes/places.routes.js'
import geocodingRoutes from './routes/geocoding.routes.js'
import favoriteRoutes from './routes/favorite.routes.js'

const app = express()
const PORT = Number(process.env.PORT) || 3000

// Allowed frontend origins
const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL
].filter((origin): origin is string => Boolean(origin))

// CORS middleware
app.use(cors({
  origin: allowedOrigins
}))

// Clerk authentication middleware
app.use(clerkMiddleware({
  authorizedParties: allowedOrigins
}))

// JSON middleware
app.use(express.json())

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Outly API is running'
  })
})

// Protected authentication test endpoint
app.get('/api/auth/me', (req, res) => {
  const { isAuthenticated, userId } = getAuth(req)

  if (!isAuthenticated || !userId) {
    res.status(401).json({
      error: 'Unauthorized'
    })
    return
  }

  res.status(200).json({
    message: 'Authentication successful',
    userId
  })
})

// Existing routes
app.use('/api/users', userRoutes)
app.use('/api/places', placesRoutes)
app.use('/api/geocoding', geocodingRoutes)
app.use('/api/favorites', favoriteRoutes)

// Start the server
app.listen(PORT, () => {
  console.log(`Outly API running at http://localhost:${PORT}`)
})
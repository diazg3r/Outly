
import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import userRoutes from './routes/user.routes.js'
import placesRoutes from './routes/places.routes.js'
import geocodingRoutes from './routes/geocoding.routes.js'

const app = express()
const PORT = Number(process.env.PORT) || 3000

// Allowed frontend origins
const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL
].filter((origin): origin is string => Boolean(origin))

// Middleware
app.use(cors({
  origin: allowedOrigins
}))

app.use(express.json())

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Outly API is running'
  })
})

// User routes
app.use('/api/users', userRoutes)
app.use('/api/places', placesRoutes)
app.use('/api/geocoding', geocodingRoutes)

// Start the server
app.listen(PORT, () => {
  console.log(`Outly API running at http://localhost:${PORT}`)
})

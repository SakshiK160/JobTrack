
import express from 'express'
import cors from 'cors'
import applicationRoutes from './routes/applicationRoutes.js'

const app = express()

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Home Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to JobTrack API!'
  })
})

// Application Routes
app.use('/api/applications', applicationRoutes)

// 404 Error Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  })
})

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message)

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  })
})

export default app

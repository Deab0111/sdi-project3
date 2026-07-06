const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const ticketRoutes = require('./routes/tickets')
const userRoutes = require('./routes/users')
const unitRoutes = require('./routes/units')
const technicianRoutes = require('./routes/technicians')
const noteRoutes = require('./routes/notes')

const app = express()
const PORT = process.env.PORT || 8080

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.use('/api/tickets', ticketRoutes)
app.use('/api/users', userRoutes)
app.use('/api/units', unitRoutes)
app.use('/api/technicians', technicianRoutes)
app.use('/api/notes', noteRoutes)

app.get('/', (req, res) => {
  res.send('Military ticket API is running')
})

app.get('/api/login/:userId', (req, res) => {
  res.cookie('userId', req.params.userId)
  res.json({ message: 'user cookie saved', userId: req.params.userId })
})

app.get('/api/current-user', (req, res) => {
  res.json({
    userId: req.cookies.userId || null
  })
})

app.use((req, res) => {
  res.status(404).json({ error: 'route not found' })
})

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
  })
}

module.exports = app
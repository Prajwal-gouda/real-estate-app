import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import propertiesRouter from './routes/properties.js'
import authRouter from './routes/auth.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/properties', propertiesRouter)

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.listen(PORT, () => console.log(`API server listening on http://localhost:${PORT}`))

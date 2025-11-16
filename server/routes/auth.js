import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import jwt from 'jsonwebtoken'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const USERS_PATH = path.join(__dirname, '..', 'data', 'users.json')

const router = express.Router()

function readUsers(){
  const raw = fs.readFileSync(USERS_PATH, 'utf-8')
  return JSON.parse(raw)
}

// POST /api/auth/login { username }
router.post('/login', (req, res) => {
  const { username } = req.body
  if(!username) return res.status(400).json({ error: 'username required' })

  const users = readUsers()
  // for demo: if user exists, issue token, otherwise create simple user
  let user = users.find(u => u.username === username)
  if(!user){
    user = { id: String(users.length + 1), username }
    users.push(user)
    fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2))
  }

  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
  res.json({ token, user })
})

// GET /api/auth/me
router.get('/me', (req, res) => {
  const auth = req.headers.authorization
  if(!auth) return res.status(401).json({ error: 'missing' })
  const token = auth.replace('Bearer ', '')
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret')
    res.json({ user: payload })
  }catch(e){
    res.status(401).json({ error: 'invalid token' })
  }
})

export default router

import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { authenticateToken } from '../utils/authMiddleware.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()
const DATA_PATH = path.join(__dirname, '..', 'data', 'properties.json')

function readData(){
  const raw = fs.readFileSync(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

function writeData(data){
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

// GET /api/properties
router.get('/', (req, res) => {
  const { city, maxPrice } = req.query
  let list = readData()
  if(city) list = list.filter(p => p.location.toLowerCase().includes(city.toLowerCase()))
  if(maxPrice) list = list.filter(p => p.price <= Number(maxPrice))
  res.json(list)
})

// GET /api/properties/:id
router.get('/:id', (req, res) => {
  const list = readData()
  const prop = list.find(p => p.id === req.params.id)
  if(!prop) return res.status(404).json({ error: 'Not found' })
  res.json(prop)
})

// POST /api/properties (protected) - create new listing
router.post('/', authenticateToken, (req, res) => {
  const list = readData()
  const nextId = String(Math.max(0, ...list.map(p=>Number(p.id))) + 1)
  const payload = { ...req.body, id: nextId }
  list.push(payload)
  writeData(list)
  res.status(201).json(payload)
})

export default router

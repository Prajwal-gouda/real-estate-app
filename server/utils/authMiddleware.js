import jwt from 'jsonwebtoken'

export function authenticateToken(req, res, next){
  const auth = req.headers.authorization
  if(!auth) return res.status(401).json({ error: 'missing token' })
  const token = auth.replace('Bearer ', '')
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret')
    req.user = payload
    next()
  }catch(e){
    res.status(401).json({ error: 'invalid token' })
  }
}

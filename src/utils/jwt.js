import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export function generateToken(payload) {
  if (!process.env.JWT_SECRET) {
    // Fallback to a dev secret in case env isn't set — consider failing loudly in production
    console.warn('JWT_SECRET is not set; using fallback secret (not for production)')
  }

  const secret = process.env.JWT_SECRET || 'dev-secret'
  const token = jwt.sign(payload, secret, { expiresIn: '8h' })
  return token
}

export function decodeToken(token) {
  const secret = process.env.JWT_SECRET || 'dev-secret'
  const decodedToken = jwt.verify(token, secret)
  return decodedToken
}

export default generateToken

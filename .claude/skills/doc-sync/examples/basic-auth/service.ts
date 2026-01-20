/**
 * INPUT: Validated email/password strings, database client, JWT secret
 * OUTPUT: JWT tokens, user entities, authentication results
 * POSITION: Core business logic - pure auth operations, HTTP-agnostic
 *
 * SYNC: If this file changes, UPDATE this header AND folder.md
 */

import { sign, verify } from 'jsonwebtoken'
import { db } from './database'

export const service = {
  login: async (email: string, password: string) => {
    const user = await db.users.findByEmail(email)
    if (!user || !verifyPassword(password, user.hash)) {
      throw new Error('Invalid credentials')
    }
    return sign({ userId: user.id }, process.env.JWT_SECRET)
  },

  register: async (email: string, password: string) => {
    const hash = hashPassword(password)
    const user = await db.users.create({ email, hash })
    return sign({ userId: user.id }, process.env.JWT_SECRET)
  },

  logout: async (token: string) => {
    // Add to blacklist or invalidate session
    return { success: true }
  }
}

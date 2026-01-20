/**
 * INPUT: Request (Elysia/Fastify), body validation schemas from model.ts
 * OUTPUT: HTTP responses (200/401/500), JWT tokens, error messages
 * POSITION: Entry point - handles HTTP layer, delegates to service
 *
 * SYNC: If this file changes, UPDATE this header AND folder.md
 */

import { service } from './service'
import { LoginSchema, RegisterSchema } from './model'

export const authController = {
  login: async (req: Request) => {
    const body = LoginSchema.parse(req.body)
    return service.login(body.email, body.password)
  },

  register: async (req: Request) => {
    const body = RegisterSchema.parse(req.body)
    return service.register(body.email, body.password)
  },

  logout: async (req: Request) => {
    return service.logout(req.headers.authorization)
  }
}

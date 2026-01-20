/**
 * INPUT: TypeBox validation library (t)
 * OUTPUT: LoginSchema, RegisterSchema, TypeScript types
 * POSITION: Data contract - defines request/response interface between controller and service
 *
 * SYNC: If this file changes, UPDATE this header AND folder.md
 */

import { t } from 'elysia'

export const LoginSchema = t.Object({
  email: t.String({ format: 'email' }),
  password: t.String({ minLength: 8 })
})

export const RegisterSchema = t.Object({
  email: t.String({ format: 'email' }),
  password: t.String({ minLength: 8 }),
  confirmPassword: t.String()
})

export type LoginInput = typeof LoginSchema.static
export type RegisterInput = typeof RegisterSchema.static

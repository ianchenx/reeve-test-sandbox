/** Create handler — duplicated email validation (see also update.ts). */

import { validateEmail } from "../validation"

export interface CreateInput {
  name: string
  email: string
}

export interface CreateResult {
  ok: boolean
  error?: string
  id?: string
}

export function handleCreate(input: CreateInput): CreateResult {
  const validation = validateEmail(input.email)
  if (!validation.valid) {
    return { ok: false, error: validation.reason }
  }

  return { ok: true, id: `usr_${Date.now()}` }
}

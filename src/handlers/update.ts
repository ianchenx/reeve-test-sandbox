/** Update handler — duplicated email validation (see also create.ts). */

import { validateEmail } from "../validation"

export interface UpdateInput {
  id: string
  email?: string
}

export interface UpdateResult {
  ok: boolean
  error?: string
}

export function handleUpdate(input: UpdateInput): UpdateResult {
  if (input.email) {
    const validation = validateEmail(input.email)
    if (!validation.valid) {
      return { ok: false, error: validation.reason }
    }
  }

  return { ok: true }
}

import { validateEmail } from "./validate-email"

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
    const emailError = validateEmail(input.email)
    if (emailError) {
      return { ok: false, error: emailError }
    }
  }

  return { ok: true }
}

import { validateEmail } from "./validate-email"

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
  const emailError = validateEmail(input.email)
  if (emailError) {
    return { ok: false, error: emailError }
  }

  return { ok: true, id: `usr_${Date.now()}` }
}

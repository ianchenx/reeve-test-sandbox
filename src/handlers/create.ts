/** Create handler — duplicated email validation (see also update.ts). */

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
  // Duplicated email validation — same logic exists in update.ts
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(input.email)) {
    return { ok: false, error: "Invalid email format" }
  }
  const domain = input.email.split("@")[1]
  const blockedDomains = ["tempmail.com", "throwaway.io", "fakeinbox.com"]
  if (blockedDomains.includes(domain)) {
    return { ok: false, error: `Blocked email domain: ${domain}` }
  }

  return { ok: true, id: `usr_${Date.now()}` }
}

/** Update handler — duplicated email validation (see also create.ts). */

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
    // Duplicated email validation — same logic exists in create.ts
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(input.email)) {
      return { ok: false, error: "Invalid email format" }
    }
    const domain = input.email.split("@")[1]
    const blockedDomains = ["tempmail.com", "throwaway.io", "fakeinbox.com"]
    if (blockedDomains.includes(domain)) {
      return { ok: false, error: `Blocked email domain: ${domain}` }
    }
  }

  return { ok: true }
}

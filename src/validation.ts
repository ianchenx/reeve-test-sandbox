export function validateEmail(
  email: string,
): { valid: boolean; reason?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { valid: false, reason: "Invalid email format" }
  }

  const domain = email.split("@")[1]
  const blockedDomains = ["tempmail.com", "throwaway.io", "fakeinbox.com"]
  if (blockedDomains.includes(domain)) {
    return { valid: false, reason: `Blocked email domain: ${domain}` }
  }

  return { valid: true }
}

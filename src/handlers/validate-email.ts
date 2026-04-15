const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const BLOCKED_DOMAINS = ["tempmail.com", "throwaway.io", "fakeinbox.com"]

export function validateEmail(email: string): string | null {
  if (!EMAIL_REGEX.test(email)) {
    return "Invalid email format"
  }
  const domain = email.split("@")[1]
  if (BLOCKED_DOMAINS.includes(domain)) {
    return `Blocked email domain: ${domain}`
  }
  return null
}

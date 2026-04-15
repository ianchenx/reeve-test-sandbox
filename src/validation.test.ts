import { expect, test } from "bun:test"
import { validateEmail } from "./validation"

test("validateEmail: valid email", () => {
  expect(validateEmail("ian@example.com")).toEqual({ valid: true })
})

test("validateEmail: invalid format", () => {
  expect(validateEmail("not-an-email")).toEqual({
    valid: false,
    reason: "Invalid email format",
  })
})

test("validateEmail: blocked domain", () => {
  expect(validateEmail("ian@tempmail.com")).toEqual({
    valid: false,
    reason: "Blocked email domain: tempmail.com",
  })
})

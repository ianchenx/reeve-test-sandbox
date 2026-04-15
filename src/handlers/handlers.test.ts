import { expect, test } from "bun:test"
import { handleCreate } from "./create"
import { handleUpdate } from "./update"

test("create: valid email", () => {
  const result = handleCreate({ name: "Ian", email: "ian@example.com" })
  expect(result.ok).toBe(true)
  expect(result.id).toBeTruthy()
})

test("create: invalid email", () => {
  const result = handleCreate({ name: "Ian", email: "not-an-email" })
  expect(result.ok).toBe(false)
})

test("create: blocked domain", () => {
  const result = handleCreate({ name: "Ian", email: "ian@tempmail.com" })
  expect(result.ok).toBe(false)
  expect(result.error).toContain("Blocked")
})

test("update: valid email", () => {
  const result = handleUpdate({ id: "usr_1", email: "new@example.com" })
  expect(result.ok).toBe(true)
})

test("update: no email change", () => {
  const result = handleUpdate({ id: "usr_1" })
  expect(result.ok).toBe(true)
})

test("update: blocked domain", () => {
  const result = handleUpdate({ id: "usr_1", email: "x@throwaway.io" })
  expect(result.ok).toBe(false)
})

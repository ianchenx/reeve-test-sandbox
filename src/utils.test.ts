import { expect, test } from "bun:test"
import { capitalize, slugify } from "./utils"

test("capitalize", () => {
  expect(capitalize("hello")).toBe("Hello")
  expect(capitalize("")).toBe("")
})

test("slugify", () => {
  expect(slugify("Hello World")).toBe("hello-world")
  expect(slugify("Foo & Bar!")).toBe("foo--bar")
})

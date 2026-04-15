import { expect, test } from "bun:test"
import { capitalize, greet, slugify } from "./utils"

test("capitalize", () => {
  expect(capitalize("hello")).toBe("Hello")
  expect(capitalize("")).toBe("")
})

test("slugify", () => {
  expect(slugify("Hello World")).toBe("hello-world")
  expect(slugify("Foo & Bar!")).toBe("foo--bar")
})

test("greet", () => {
  expect(greet("Ian")).toBe("Hello, Ian!")
})

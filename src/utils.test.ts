import { expect, test } from "bun:test"
import * as utils from "./utils"

test("capitalize", () => {
  expect(utils.capitalize("hello")).toBe("Hello")
  expect(utils.capitalize("")).toBe("")
})

test("slugify", () => {
  expect(utils.slugify("Hello World")).toBe("hello-world")
  expect(utils.slugify("Foo & Bar!")).toBe("foo--bar")
})

test("greet", () => {
  expect(utils.greet("Ian")).toBe("Hello, Ian!")
})

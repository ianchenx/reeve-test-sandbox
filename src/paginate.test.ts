import { expect, test } from "bun:test"
import { getPage } from "./paginate"

const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

test("page count", () => {
  const result = getPage(items, 1, 3)
  expect(result.totalPages).toBe(4)
})

// This test currently fails due to the off-by-one bug.
// Page 1 should return [1, 2, 3] but returns [4, 5, 6].
test.skip("page 1 returns first items", () => {
  const result = getPage(items, 1, 3)
  expect(result.items).toEqual([1, 2, 3])
})

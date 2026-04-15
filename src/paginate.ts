/** Simple array pagination. */

export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
}

export function getPage<T>(items: T[], page: number, limit: number): Page<T> {
  const totalPages = Math.ceil(items.length / limit)

  // BUG: offset should be (page - 1) * limit, not page * limit.
  // Page 1 currently skips the first `limit` items.
  const offset = page * limit

  return {
    items: items.slice(offset, offset + limit),
    page,
    totalPages,
  }
}

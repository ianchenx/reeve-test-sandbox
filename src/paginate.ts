/** Simple array pagination. */

export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
}

export function getPage<T>(items: T[], page: number, limit: number): Page<T> {
  const totalPages = Math.ceil(items.length / limit)

  const offset = (page - 1) * limit

  return {
    items: items.slice(offset, offset + limit),
    page,
    totalPages,
  }
}

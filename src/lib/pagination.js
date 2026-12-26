/**
 * The directory and the first page of search results show 12 cards. Each
 * "Show more" click reveals another 12 so every record stays reachable without
 * rendering all 600 cards at once.
 */
export const INITIAL_VISIBLE_RESULTS = 12
export const RESULTS_PAGE_SIZE = 12

export function getNextVisibleCount(
  currentCount,
  totalCount,
  pageSize = RESULTS_PAGE_SIZE,
) {
  if (
    !Number.isFinite(currentCount) ||
    !Number.isFinite(totalCount) ||
    !Number.isFinite(pageSize)
  ) {
    return 0
  }

  return Math.max(
    0,
    Math.min(Math.floor(totalCount), Math.floor(currentCount + pageSize)),
  )
}

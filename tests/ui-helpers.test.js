import { afterEach, describe, expect, it, vi } from 'vitest'
import { copyToClipboard } from '../src/lib/clipboard.js'
import {
  getNextVisibleCount,
  INITIAL_VISIBLE_RESULTS,
  RESULTS_PAGE_SIZE,
} from '../src/lib/pagination.js'
import { getMatchMeta } from '../src/lib/resultLabels.js'

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(
  globalThis.navigator,
  'clipboard',
)

function installClipboard(clipboard) {
  Object.defineProperty(globalThis.navigator, 'clipboard', {
    value: clipboard,
    configurable: true,
  })
}

afterEach(() => {
  if (originalClipboardDescriptor) {
    Object.defineProperty(
      globalThis.navigator,
      'clipboard',
      originalClipboardDescriptor,
    )
  } else {
    delete globalThis.navigator.clipboard
  }
})

describe('getMatchMeta', () => {
  it.each([
    ['current-exact', 'name', 'Current name · Exact match'],
    ['previous-exact', 'oldName', 'Previous name · Exact match'],
    ['current-core-exact', 'name', 'Current name · Core name match'],
    ['previous-core-exact', 'oldName', 'Previous name · Core name match'],
    ['current-prefix', 'name', 'Current name · Name prefix'],
    ['previous-prefix', 'oldName', 'Previous name · Name prefix'],
    ['current-tokens', 'name', 'Current name · Word match'],
    ['previous-tokens', 'oldName', 'Previous name · Word match'],
    ['current-fuzzy', 'name', 'Current name · Close spelling'],
    ['previous-fuzzy', 'oldName', 'Previous name · Close spelling'],
    ['cin-exact', 'companyNumber', 'Company number · Exact CIN'],
    ['cin-prefix', 'companyNumber', 'Company number · CIN prefix'],
    ['cin-partial', 'companyNumber', 'Company number · CIN contains'],
  ])('labels %s in %s as "%s"', (matchType, matchedField, badgeLabel) => {
    const meta = getMatchMeta({ matchType, matchedField })

    expect(meta).toMatchObject({ badgeLabel })
    expect(meta.typeLabel.length).toBeGreaterThan(0)
    expect(meta.fieldLabel.length).toBeGreaterThan(0)
    expect(meta.description).toContain(meta.typeLabel)
  })

  it('describes a fuzzy previous-name match in plain words', () => {
    expect(
      getMatchMeta({
        matchType: 'previous-fuzzy',
        matchedField: 'oldName',
      }),
    ).toEqual({
      typeLabel: 'Close spelling',
      fieldLabel: 'Previous name',
      badgeLabel: 'Previous name · Close spelling',
      description: 'Close spelling in previous name',
    })
  })

  it('returns null for directory browsing and missing results', () => {
    expect(
      getMatchMeta({ matchType: 'directory', matchedField: null }),
    ).toBeNull()
    expect(getMatchMeta(null)).toBeNull()
    expect(getMatchMeta({})).toBeNull()
  })

  it('falls back safely for an unknown future match type', () => {
    expect(
      getMatchMeta({ matchType: 'unknown', matchedField: 'unknown' }),
    ).toMatchObject({ badgeLabel: 'Record · Match' })
  })
})

describe('pagination helpers', () => {
  it('starts with 12 cards and pages by 12', () => {
    expect(INITIAL_VISIBLE_RESULTS).toBe(12)
    expect(RESULTS_PAGE_SIZE).toBe(12)
    expect(getNextVisibleCount(12, 600)).toBe(24)
    expect(getNextVisibleCount(24, 600)).toBe(36)
  })

  it('never overshoots the total and reaches all 600 records', () => {
    expect(getNextVisibleCount(588, 600)).toBe(600)
    expect(getNextVisibleCount(600, 600)).toBe(600)
    expect(getNextVisibleCount(48, 49)).toBe(49)
    expect(getNextVisibleCount(0, 5)).toBe(5)

    let visible = INITIAL_VISIBLE_RESULTS
    let clicks = 0
    while (visible < 600) {
      visible = getNextVisibleCount(visible, 600)
      clicks += 1
    }
    expect(visible).toBe(600)
    expect(clicks).toBe(49)
  })

  it('returns 0 for invalid numeric input', () => {
    expect(getNextVisibleCount(Number.NaN, 600)).toBe(0)
    expect(getNextVisibleCount(12, Number.POSITIVE_INFINITY)).toBe(0)
    expect(getNextVisibleCount(-40, 10)).toBe(0)
  })
})

describe('copyToClipboard', () => {
  it('rejects empty and non-string values', async () => {
    expect(await copyToClipboard('')).toBe(false)
    expect(await copyToClipboard(null)).toBe(false)
    expect(await copyToClipboard(undefined)).toBe(false)
  })

  it('uses the async Clipboard API when it is available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    installClipboard({ writeText })

    await expect(
      copyToClipboard('U91543WB1991PTC100411'),
    ).resolves.toBe(true)
    expect(writeText).toHaveBeenCalledTimes(1)
    expect(writeText).toHaveBeenCalledWith('U91543WB1991PTC100411')
  })

  it('reports failure when the Clipboard API rejects and no DOM fallback exists', async () => {
    installClipboard({
      writeText: vi.fn().mockRejectedValue(new Error('Permission denied')),
    })

    await expect(copyToClipboard('U91543WB1991PTC100411')).resolves.toBe(
      false,
    )
  })
})

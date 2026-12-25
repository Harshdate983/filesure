import { useCallback, useEffect, useState } from 'react'
import { CsvImportError, parseCompanies } from '../lib/csv.js'

const DEFAULT_CSV_URL = `${import.meta.env.BASE_URL ?? '/'}companies.csv`

function createLoadingState() {
  return {
    status: 'loading',
    companies: [],
    warnings: [],
    totalRows: 0,
    error: null,
  }
}

/**
 * Load companies.csv once when the app starts, with a retry path for network
 * or file errors.
 *
 * status is one of: 'loading' | 'success' | 'error'
 */
export function useCompanies(csvUrl = DEFAULT_CSV_URL) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState(createLoadingState)

  useEffect(() => {
    const controller = new AbortController()
    let isCurrentRequest = true

    async function loadCompanies() {
      try {
        const response = await fetch(csvUrl, { signal: controller.signal })

        if (!response.ok) {
          throw new CsvImportError(
            `The company data file could not be loaded (HTTP ${response.status}).`,
            { code: 'FETCH_FAILED' },
          )
        }

        const csvText = await response.text()
        const parsed = parseCompanies(csvText)

        if (!isCurrentRequest) return

        setState({
          status: 'success',
          companies: parsed.companies,
          warnings: parsed.warnings,
          totalRows: parsed.totalRows,
          error: null,
        })
      } catch (error) {
        // Aborts happen during React StrictMode's extra dev render and when
        // the component unmounts. They are expected, not user-facing errors.
        if (error?.name === 'AbortError' || !isCurrentRequest) return

        const loadError =
          error instanceof CsvImportError
            ? error
            : new CsvImportError(
                'We could not load the company register. Check your connection and try again.',
                { code: 'FETCH_FAILED' },
              )

        setState({
          ...createLoadingState(),
          status: 'error',
          error: loadError,
        })
      }
    }

    loadCompanies()

    return () => {
      isCurrentRequest = false
      controller.abort()
    }
  }, [attempt, csvUrl])

  const retry = useCallback(() => {
    setState(createLoadingState())
    setAttempt((currentAttempt) => currentAttempt + 1)
  }, [])

  return { ...state, retry }
}

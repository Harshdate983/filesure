import { useCallback, useEffect, useRef, useState } from 'react'
import { copyToClipboard } from '../lib/clipboard.js'

/**
 * Shared copy feedback for a single button. The state resets automatically so
 * the button can be used again without reloading the page.
 */
export function useCopyToClipboard(resetDelay = 2200) {
  const [copyState, setCopyState] = useState('idle')
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current)
    }
  }, [])

  const copy = useCallback(
    async (text) => {
      const didCopy = await copyToClipboard(text)

      setCopyState(didCopy ? 'copied' : 'failed')

      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null
        setCopyState('idle')
      }, resetDelay)

      return didCopy
    },
    [resetDelay],
  )

  return { copyState, copy }
}

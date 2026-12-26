/**
 * Copy text to the clipboard and report whether it worked.
 *
 * The async Clipboard API is preferred. A hidden textarea fallback keeps the
 * copy button usable in browsers or embedded previews where the API is
 * unavailable or blocked.
 */
export async function copyToClipboard(text) {
  if (typeof text !== 'string' || text.length === 0) return false

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.clipboard?.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Permission can be denied in non-secure or embedded contexts. Fall
      // through to the selection-based fallback below.
    }
  }

  if (typeof document === 'undefined') return false

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.setAttribute('aria-hidden', 'true')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.left = '-9999px'
  textarea.style.opacity = '0'

  const previousFocus =
    typeof document.activeElement === 'object' ? document.activeElement : null

  document.body.appendChild(textarea)
  textarea.focus()
  textarea.select()
  textarea.setSelectionRange(0, textarea.value.length)

  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }

  textarea.remove()

  if (
    previousFocus &&
    typeof previousFocus.focus === 'function' &&
    previousFocus.isConnected
  ) {
    previousFocus.focus()
  }

  return copied
}

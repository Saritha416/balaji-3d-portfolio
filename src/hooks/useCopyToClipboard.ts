import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const copy = useCallback(
    async (text: string) => {
      window.clearTimeout(timer.current)
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setFailed(false)
      } catch {
        setCopied(false)
        setFailed(true)
      }
      timer.current = window.setTimeout(() => {
        setCopied(false)
        setFailed(false)
      }, resetMs)
    },
    [resetMs],
  )

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return { copied, failed, copy }
}
import { useEffect, useRef, useState } from 'react'

// Width of an element, kept up to date, so a wheel can be sized to fit its column
export const useElementWidth = <T extends HTMLElement>(initial: number) => {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(initial)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, width] as const
}

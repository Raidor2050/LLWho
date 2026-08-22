import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [shouldReduce, setShouldReduce] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setShouldReduce(query.matches)

    const handler = (e: MediaQueryListEvent) => setShouldReduce(e.matches)
    query.addEventListener('change', handler)
    return () => query.removeEventListener('change', handler)
  }, [])

  return shouldReduce
}

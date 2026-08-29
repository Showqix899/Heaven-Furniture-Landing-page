import { useEffect, useRef, useCallback } from 'react'

export function useScrollProgress() {
  const ref = useRef(null)
  const progressRef = useRef(0)

  const getProgress = useCallback(() => {
    if (!ref.current) return 0

    const rect = ref.current.getBoundingClientRect()
    const sectionHeight = rect.height - window.innerHeight
    let progress = -rect.top / sectionHeight
    progress = Math.max(0, Math.min(1, progress))

    return progress
  }, [])

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          progressRef.current = getProgress()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [getProgress])

  return [ref, progressRef]
}

import { useEffect, useRef } from 'react'

export function useReveal(threshold = 0.15, once = false) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          // Only unobserve if 'once' is true (for one-time animations)
          if (once) {
            observer.unobserve(entry.target)
          }
        } else {
          // Remove 'in' class when element leaves view (if not 'once' mode)
          if (!once) {
            entry.target.classList.remove('in')
          }
        }
      })
    }, { threshold })

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, once])

  return ref
}

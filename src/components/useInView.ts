// import { useEffect, useRef, useState } from 'react'

// export function useInView(threshold = 0.1): [React.RefObject<HTMLElement>, boolean] {
//   const ref = useRef<HTMLElement>(null)
//   const [inView, setInView] = useState(false)

//   useEffect(() => {
//     const el = ref.current
//     if (!el) return
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setInView(true)
//           observer.unobserve(el)
//         }
//       },
//       { threshold }
//     )
//     observer.observe(el)
//     return () => observer.disconnect()
//   }, [threshold])

//   return [ref, inView]
// }


import { useEffect, useRef, useState } from 'react'

export function useInView(
  threshold = 0.1
): [React.RefObject<HTMLElement | null>, boolean] {
  const ref = useRef<HTMLElement | null>(null) // ✅ FIX
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView] // ✅ now types match
}
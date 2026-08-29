import { useEffect, useRef, useState } from 'react'

export function useMouseParallax(strength = 18) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const supportsHover = window.matchMedia('(hover: hover)').matches
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!supportsHover || !supportsFinePointer) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let raf = 0

    const onMove = (e) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      targetX = ((e.clientX - cx) / window.innerWidth) * strength
      targetY = ((e.clientY - cy) / window.innerHeight) * strength
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      setOffset({ x: currentX, y: currentY })
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [strength])

  return [ref, offset]
}
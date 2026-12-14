import { useEffect, useState } from 'react'

/* Кастомный курсор — только на десктопе, ненавязчивый */
export function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setIsDesktop(mq.matches)
    const handler = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    if (!isDesktop) return

    const handleMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const handleOver = () => setHovered(true)
    const handleOut = () => setHovered(false)

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver, true)
    document.addEventListener('mouseout', handleOut, true)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver, true)
      document.removeEventListener('mouseout', handleOut, true)
    }
  }, [isDesktop])

  if (!isDesktop) return null

  return (
    <div
      className={`custom-cursor ${hovered ? 'hovered' : ''}`}
      style={{ left: pos.x, top: pos.y }}
      aria-hidden="true"
    />
  )
}

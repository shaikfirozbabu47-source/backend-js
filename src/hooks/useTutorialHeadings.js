import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { extractHeadings } from '../utils/headings'

function headingsEqual(a, b) {
  if (a.length !== b.length) {
    return false
  }

  return a.every(
    (item, index) =>
      item.id === b[index].id &&
      item.label === b[index].label &&
      item.level === b[index].level,
  )
}

export function useTutorialHeadings(containerRef) {
  const { pathname } = useLocation()
  const [headings, setHeadings] = useState([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return undefined
    }

    const syncHeadings = () => {
      const next = extractHeadings(container)
      setHeadings((prev) => (headingsEqual(prev, next) ? prev : next))
    }

    const frameId = window.requestAnimationFrame(syncHeadings)
    const observer = new MutationObserver(syncHeadings)

    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
    })

    return () => {
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [containerRef, pathname])

  return headings
}

import { useEffect, useState } from 'react'
import './VisitorCounter.css'

export default function VisitorCounter() {
  const [count, setCount] = useState(null)

  useEffect(() => {
    const key = 'mm_portfolio_visits'
    const stored = parseInt(localStorage.getItem(key) || '0', 10)
    const alreadyCounted = sessionStorage.getItem(key)
    const next = alreadyCounted ? stored : stored + 1
    if (!alreadyCounted) {
      localStorage.setItem(key, next)
      sessionStorage.setItem(key, '1')
    }
    setCount(next)
  }, [])

  if (count === null) return null

  return (
    <span className="visitor-counter" title="Total visits">
      <span className="visitor-dot" />
      {count.toLocaleString()} {count === 1 ? 'visit' : 'visits'}
    </span>
  )
}

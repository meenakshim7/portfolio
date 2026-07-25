import { useEffect, useState } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen({ onDone }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setHiding(true), 1400)
    const t2 = setTimeout(() => onDone(), 1900)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  return (
    <div className={`loading-screen ${hiding ? 'hiding' : ''}`}>
      <div className="loading-inner">
        <div className="loading-ring" />
        <p className="loading-name">MM</p>
      </div>
    </div>
  )
}

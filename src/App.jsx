import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Blobs from './components/Blobs'
import Particles from './components/Particles'
import BackToTop from './components/BackToTop'
import LoadingScreen from './components/LoadingScreen'
import VisitorCounter from './components/VisitorCounter'
import NotFound from './pages/NotFound'

function Portfolio() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={`page-wrapper ${mounted ? 'page-enter' : ''}`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer>
        <div className="footer-inner">
          <p>© 2026 Meenakshi Murali. Built with React + Vite.</p>
          <VisitorCounter />
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Blobs />
      <Particles />
      <BackToTop />
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      {!loading && (
        <HashRouter>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      )}
    </>
  )
}

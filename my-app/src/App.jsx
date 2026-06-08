import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import NotFound from './pages/NotFound'

function AnimatedRoutes() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [transitionStage, setTransitionStage] = useState('fadeIn')

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage('fadeOut')
    }
  }, [location, displayLocation])

  return (
    <>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideOut {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(-60px); }
        }
        .fadeIn  { animation: slideIn  0.3s ease forwards; }
        .fadeOut { animation: slideOut 0.3s ease forwards; }
      `}</style>
      <div
        className={transitionStage}
        onAnimationEnd={() => {
          if (transitionStage === 'fadeOut') {
            setDisplayLocation(location)
            setTransitionStage('fadeIn')
          }
        }}
      >
        <Routes location={displayLocation}>
          <Route path="/"          element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about"     element={<About />} />
          <Route path="*"          element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <AnimatedRoutes />
      </main>
    </>
  )
}
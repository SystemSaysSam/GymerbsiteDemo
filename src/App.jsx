

import './App.css'
import { Footer } from './components/footer'
import { Navbar } from './components/navbar'
import { Homepage } from './homepage'
import { Routes, Route } from 'react-router-dom'
import { Membership } from './membershippage'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Equipment } from './components/equipments'

function App() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      // only runs if URL has #something
      const el = document.querySelector(location.hash)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    } else {
      // normal page navigation — instant scroll to top
      window.scrollTo(0, 0)
    }
  }, [location])
  return (
    <>
    <Navbar />
    <Routes>
        <Route path="/" element={<Homepage/>} />
        <Route path="/membership" element={<Membership />} />
        <Route path='/equipments' element={<Equipment />}/>
    </Routes>
      <Footer />
    </>
  )
}

export default App

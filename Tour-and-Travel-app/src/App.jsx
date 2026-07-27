import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Home, About, Contacts, TourDetails, Tours } from './pages'
import { Navbar, HeroSection, SearchBar } from './components'

function App() {


  return (
    <>
    <div>
        <Navbar />
    </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contacts" element={<Contacts />} />
        <Route path="/TourDetails" element={<TourDetails />} />
        <Route path="/Tours" element={<Tours />}></Route>
      </Routes>
      <HeroSection />
      <SearchBar />
    </>
  )
}

export default App

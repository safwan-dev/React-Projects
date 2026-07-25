import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Home, About, Contacts, TourDetails, Tours } from './pages'

function App() {


  return (
    <>
    <div>
      <nav>
          <Link to="/">Home</Link> |
          <Link to="/About">About</Link> |
          <Link to="/Contacts">Contacts</Link> |
          <Link to="/TourDetails">Tour Details</Link> |
          <Link to="/Tours">Tours</Link>
        </nav>
    </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contacts" element={<Contacts />} />
        <Route path="/TourDetails" element={<TourDetails />} />
        <Route path="/Tours" element={<Tours />}></Route>
      </Routes>
    </>
  )
}

export default App

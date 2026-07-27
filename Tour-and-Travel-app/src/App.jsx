import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Home, About, Contacts, TourDetails, 
  Tours, NotFound } from './pages'

function App() {


  return (
    <>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contacts" element={<Contacts />} />
        <Route path="/TourDetails" element={<TourDetails />} />
        <Route path="/Tours" element={<Tours />}></Route>
        <Route path='*' element={<NotFound />}></Route>
    </Routes>
    </>
  )
}

export default App

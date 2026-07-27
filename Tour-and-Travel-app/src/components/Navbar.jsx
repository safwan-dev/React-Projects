import React, { useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { HiOutlineMenu } from "react-icons/hi";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

  return (
    <div>
        <nav className='flex justify-between items-center px-6
        py-4 bg-white shadow-md'>
            <div className='text-2xl font-bold text-blue-600 cursor-pointer'>
                TravelGo
            </div>
            <div className='hidden md:flex items-center gap-8'>
                <Link className='text-gray-700 font-medium hover:text-blue-600
                transition-colors duration-300' 
                to="/">Home</Link> 
                <Link className='text-gray-700 font-medium hover:text-blue-600
                transition-colors duration-300' 
                to="/About">About</Link> 
                <Link className='text-gray-700 font-medium hover:text-blue-600
                transition-colors duration-300' 
                to="/Contacts">Contacts</Link> 
                <Link className='text-gray-700 font-medium hover:text-blue-600
                transition-colors duration-300' 
                to="/TourDetails">Tour Details</Link> 
                <Link className='text-gray-700 font-medium hover:text-blue-600
                transition-colors duration-300' 
                to="/Tours">Tours</Link>
            </div>
            <button className='hidden md:block bg-blue-600 text-white px-5 py-2
            rounded-full font-medium hover:bg-blue-700 transition-colors duration-300'
            >
            Book Now
            </button>
            <HiOutlineMenu className='text-2xl cursor-pointer md:hidden' 
            onClick={toggleMenu}/>
        </nav>
        {isMenuOpen ? (
            <div className="md:hidden flex flex-col gap-4 bg-white px-6 py-4 shadow-md">
            <Link to="/">Home</Link>
            <Link to="/About">About</Link>
            <Link to="/Tours">Tours</Link>
            <Link to="/Contacts">Contact</Link>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full 
            hover:bg-blue-700 transition-colors duration-300">
                Book Now
            </button>
            <span
            className="text-2xl cursor-pointer md:hidden"
            onClick={toggleMenu}
            >
                ✕
            </span>
        </div>
        ) : (
            <HiOutlineMenu
            className="text-2xl cursor-pointer md:hidden"
            onClick={toggleMenu}
            />
        )
    }
    </div>
  )
}

export default Navbar